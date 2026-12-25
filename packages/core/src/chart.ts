/** Chart geometry without any framework: data in, SVG coordinates and paths out. */

export interface ChartSeries {
  name: string;
  data: readonly number[];
  /** CSS color. Defaults to the theme color of the series position. */
  color?: string;
}

export interface ChartInput {
  width: number;
  height: number;
  labels: readonly string[];
  series: readonly ChartSeries[];
  formatValue: (value: number) => string;
}

export interface ChartFrame {
  plot: { left: number; right: number; top: number; bottom: number };
  yTicks: { y: number; label: string }[];
  xTicks: { x: number; label: string }[];
  /** Horizontal center of every label. */
  centers: number[];
}

export interface LineChartLayout extends ChartFrame {
  lines: { name: string; color: string; path: string; area: string; ys: number[] }[];
}

export interface BarChartLayout extends ChartFrame {
  /** Width of the slot around each label, used for highlighting. */
  band: number;
  bars: { key: string; series: number; index: number; color: string; path: string }[];
}

const TICK_CHAR_WIDTH = 6.6;
const MIN_LABEL_GAP = 16;
const MAX_BAR_WIDTH = 24;
const BAR_GAP = 2;
const BAR_RADIUS = 4;
export const MAX_SERIES = 3;

export function seriesColor(series: ChartSeries, index: number): string {
  return series.color ?? `var(--hm-series-${index + 1})`;
}

function assertSeries(series: readonly ChartSeries[]): void {
  const withoutColor = series.findIndex((entry, index) => index >= MAX_SERIES && !entry.color);
  if (withoutColor >= 0) {
    throw new Error(`Harbor Mint charts have ${MAX_SERIES} series colors. Set "color" for "${series[withoutColor].name}".`);
  }
}

/** Round tick values that cover the range, always including zero. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  const low = Math.min(0, min);
  const high = Math.max(0, max);
  const span = high - low || 1;
  const rough = span / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 2, 2.5, 5, 10].find((factor) => factor * power >= rough * 0.999) ?? 10) * power;
  const first = Math.floor(low / step + 1e-9);
  const last = Math.max(first + 1, Math.ceil(high / step - 1e-9));
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

const round = (value: number) => Math.round(value * 100) / 100;

function createFrame(input: ChartInput, slots: "points" | "bands") {
  const { width, height, labels, series, formatValue } = input;
  assertSeries(series);
  const values = series.flatMap((entry) => entry.data.slice(0, labels.length)).filter(Number.isFinite);
  const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values));
  const tickLabels = ticks.map(formatValue);
  const labelWidth = Math.max(...labels.map((label) => label.length), 0) * TICK_CHAR_WIDTH;

  const left = Math.ceil(Math.max(...tickLabels.map((label) => label.length)) * TICK_CHAR_WIDTH) + 10;
  const sidePadding = slots === "points" ? labelWidth / 2 : 0;
  const plot = { left, right: Math.max(left + 1, width - 4), top: 8, bottom: height - 26 };
  const start = plot.left + sidePadding;
  const inner = Math.max(1, plot.right - sidePadding - start);

  const low = ticks[0];
  const range = ticks[ticks.length - 1] - low;
  const y = (value: number) => round(plot.bottom - ((value - low) / range) * (plot.bottom - plot.top));

  const band = labels.length ? inner / labels.length : inner;
  const centers = labels.map((_, i) => {
    if (slots === "bands") return round(start + band * (i + 0.5));
    return round(labels.length > 1 ? start + (inner * i) / (labels.length - 1) : start + inner / 2);
  });

  const every = Math.max(1, Math.ceil((labels.length * (labelWidth + MIN_LABEL_GAP)) / inner));
  const frame: ChartFrame = {
    plot,
    yTicks: ticks.map((value, i) => ({ y: y(value), label: tickLabels[i] })),
    xTicks: centers.map((x, i) => ({ x, label: labels[i] })).filter((_, i) => i % every === 0),
    centers,
  };
  return { frame, y, band };
}

function polyline(points: readonly (readonly [number, number])[]): string {
  return points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
}

export function lineChart(input: ChartInput): LineChartLayout {
  const { frame, y } = createFrame(input, "points");
  const zero = y(0);
  const lines = input.series.map((series, index) => {
    const ys = series.data.slice(0, input.labels.length).map(y);
    const path = polyline(ys.map((value, i) => [frame.centers[i], value] as const));
    const area = ys.length ? `${path}L${frame.centers[ys.length - 1]} ${zero}L${frame.centers[0]} ${zero}Z` : "";
    return { name: series.name, color: seriesColor(series, index), path, area, ys };
  });
  return { ...frame, lines };
}

/** Column with rounded corners at the value end only. */
function barPath(x: number, width: number, zero: number, end: number): string {
  const radius = Math.min(BAR_RADIUS, width / 2, Math.abs(zero - end));
  const inward = end <= zero ? radius : -radius;
  const right = round(x + width);
  return (
    `M${round(x)} ${zero}V${round(end + inward)}Q${round(x)} ${end} ${round(x + radius)} ${end}` +
    `H${round(right - radius)}Q${right} ${end} ${right} ${round(end + inward)}V${zero}Z`
  );
}

export function barChart(input: ChartInput): BarChartLayout {
  const { frame, y, band } = createFrame(input, "bands");
  const count = Math.max(1, input.series.length);
  const barWidth = Math.max(1, Math.min(MAX_BAR_WIDTH, (band * 0.7 - BAR_GAP * (count - 1)) / count));
  const groupWidth = barWidth * count + BAR_GAP * (count - 1);
  const zero = y(0);
  const bars = input.series.flatMap((series, s) =>
    series.data.slice(0, input.labels.length).map((value, index) => ({
      key: `${s}-${index}`,
      series: s,
      index,
      color: seriesColor(series, s),
      path: barPath(frame.centers[index] - groupWidth / 2 + s * (barWidth + BAR_GAP), barWidth, zero, y(value)),
    })),
  );
  return { ...frame, band, bars };
}

/** Path in a 100×32 box, stretched by the component. */
export function sparklinePath(data: readonly number[]): string {
  if (data.length === 0) return "";
  const min = Math.min(...data);
  const range = Math.max(...data) - min;
  return polyline(
    data.map((value, i) => [
      round(data.length > 1 ? (i / (data.length - 1)) * 100 : 50),
      round(range ? 30 - ((value - min) / range) * 28 : 16),
    ]),
  );
}

export function nearestIndex(centers: readonly number[], x: number): number {
  let best = 0;
  centers.forEach((center, i) => {
    if (Math.abs(center - x) < Math.abs(centers[best] - x)) best = i;
  });
  return best;
}

/** Tooltip position beside the active label, on the side with more room. */
export function tooltipStyle(center: number, width: number): { left?: string; right?: string } {
  return center < width / 2 ? { left: `${center + 12}px` } : { right: `${width - center + 12}px` };
}
