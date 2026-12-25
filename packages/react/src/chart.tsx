import {
  barChart,
  lineChart,
  nearestIndex,
  nextIndex,
  seriesColor,
  sparklinePath,
  tooltipStyle,
  type ChartFrame,
  type ChartSeries,
} from "@harbor-mint/core";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./util";

export interface ChartProps {
  /** Describes the chart for screen readers. */
  label: string;
  /** One entry per data point, shown along the horizontal axis. */
  labels: string[];
  series: ChartSeries[];
  height?: number;
  formatValue?: (value: number) => string;
  /** Text of the switch that reveals the data as a table. */
  tableLabel?: string;
}

export interface LineChartProps extends ChartProps {
  /** Fills the space below the first line. */
  area?: boolean;
}

const DEFAULT_WIDTH = 640;
const defaultFormat = (value: number) => value.toLocaleString("en-US");

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(1, Math.round(entry.contentRect.width))));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

const keyStyle = (color: string) => ({ "--hm-key": color }) as CSSProperties;

/** Legend, axes, tooltip, keyboard access and data table shared by all charts. */
function ChartFigure({
  label,
  labels,
  series,
  height,
  formatValue,
  tableLabel,
  width,
  frame,
  frameRef,
  block,
  children,
}: Required<ChartProps> & {
  width: number;
  frame: ChartFrame;
  frameRef: React.Ref<HTMLDivElement>;
  /** Legend keys as squares for bars, as strokes for lines. */
  block?: boolean;
  children: (active: number | null) => ReactNode;
}) {
  const [selected, setActive] = useState<number | null>(null);
  const active = selected !== null && selected < labels.length ? selected : null;
  const { plot } = frame;

  return (
    <div className="hm-chart">
      {series.length > 1 && (
        <div className="hm-chart__legend">
          {series.map((entry, i) => (
            <span key={entry.name}>
              <i className={cx("hm-chart__key", block && "hm-chart__key--block")} style={keyStyle(seriesColor(entry, i))} />
              {entry.name}
            </span>
          ))}
        </div>
      )}
      <div className="hm-chart__frame" ref={frameRef}>
        <svg
          className="hm-chart__plot"
          viewBox={`0 0 ${width} ${height}`}
          height={height}
          role="img"
          aria-label={label}
          tabIndex={0}
          onPointerMove={(event) => {
            if (labels.length === 0) return;
            const x = event.clientX - event.currentTarget.getBoundingClientRect().left;
            setActive(nearestIndex(frame.centers, x));
          }}
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") return setActive(null);
            const next = nextIndex(event.key, active ?? -1, labels.length);
            if (next === null) return;
            event.preventDefault();
            setActive(next);
          }}
        >
          {frame.yTicks.map((tick) => (
            <g key={tick.y}>
              <line className="hm-chart__grid" x1={plot.left} x2={plot.right} y1={tick.y} y2={tick.y} />
              <text className="hm-chart__tick" x={plot.left - 8} y={tick.y} dy="0.32em" textAnchor="end">
                {tick.label}
              </text>
            </g>
          ))}
          {frame.xTicks.map((tick) => (
            <text key={tick.x} className="hm-chart__tick" x={tick.x} y={height - 6} textAnchor="middle">
              {tick.label}
            </text>
          ))}
          {children(active)}
        </svg>
        {active !== null && (
          <div className="hm-chart__tooltip" style={tooltipStyle(frame.centers[active], width)} role="status">
            <div className="hm-chart__tooltip-label">{labels[active]}</div>
            {series.map((entry, i) => (
              <div key={entry.name} className="hm-chart__tooltip-row">
                <i className="hm-chart__key" style={keyStyle(seriesColor(entry, i))} />
                <strong>{entry.data[active] === undefined ? "–" : formatValue(entry.data[active])}</strong>
                <span>{entry.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <details className="hm-chart__table">
        <summary>{tableLabel}</summary>
        <div className="hm-table">
          <table aria-label={label}>
            <thead>
              <tr>
                <td />
                {series.map((entry) => (
                  <th key={entry.name} scope="col" className="hm-table__end">
                    {entry.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((name, i) => (
                <tr key={i}>
                  <th scope="row">{name}</th>
                  {series.map((entry) => (
                    <td key={entry.name} className="hm-table__end">
                      {entry.data[i] === undefined ? "–" : formatValue(entry.data[i])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

export function LineChart({
  area = false,
  height = 260,
  formatValue = defaultFormat,
  tableLabel = "Show data as table",
  ...props
}: LineChartProps) {
  const [ref, width] = useWidth();
  const layout = lineChart({ ...props, width, height, formatValue });
  return (
    <ChartFigure {...props} {...{ height, formatValue, tableLabel, width }} frame={layout} frameRef={ref}>
      {(active) => (
        <>
          {active !== null && (
            <line
              className="hm-chart__cursor"
              x1={layout.centers[active]}
              x2={layout.centers[active]}
              y1={layout.plot.top}
              y2={layout.plot.bottom}
            />
          )}
          {area && layout.lines[0] && (
            <path className="hm-chart__area" d={layout.lines[0].area} style={{ fill: layout.lines[0].color }} />
          )}
          {layout.lines.map((line) => (
            <path key={line.name} className="hm-chart__line" d={line.path} style={{ stroke: line.color }} />
          ))}
          {active !== null &&
            layout.lines.map(
              (line) =>
                line.ys[active] !== undefined && (
                  <circle
                    key={line.name}
                    className="hm-chart__dot"
                    cx={layout.centers[active]}
                    cy={line.ys[active]}
                    r={5}
                    style={{ fill: line.color }}
                  />
                ),
            )}
        </>
      )}
    </ChartFigure>
  );
}

export function BarChart({
  height = 260,
  formatValue = defaultFormat,
  tableLabel = "Show data as table",
  ...props
}: ChartProps) {
  const [ref, width] = useWidth();
  const layout = barChart({ ...props, width, height, formatValue });
  return (
    <ChartFigure {...props} {...{ height, formatValue, tableLabel, width }} frame={layout} frameRef={ref} block>
      {(active) => (
        <>
          {active !== null && (
            <rect
              className="hm-chart__band"
              x={layout.centers[active] - layout.band / 2}
              y={layout.plot.top}
              width={layout.band}
              height={layout.plot.bottom - layout.plot.top}
            />
          )}
          {layout.bars.map((bar) => (
            <path key={bar.key} d={bar.path} style={{ fill: bar.color }} />
          ))}
        </>
      )}
    </ChartFigure>
  );
}

/** Small trend line without axes, for use next to a number that names the value. */
export function Sparkline({ data, color = "var(--hm-series-1)" }: { data: number[]; color?: string }) {
  return (
    <svg className="hm-sparkline" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden>
      <path className="hm-chart__line" d={sparklinePath(data)} vectorEffect="non-scaling-stroke" style={{ stroke: color }} />
    </svg>
  );
}
