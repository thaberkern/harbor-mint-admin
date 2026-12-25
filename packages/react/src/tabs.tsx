import { nextIndex } from "@harbor-mint/core";
import { useId, type KeyboardEvent, type ReactNode } from "react";

/** Arrow keys select the next option and move the focus with it. */
function moveSelection(event: KeyboardEvent<HTMLElement>, selector: string) {
  const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(selector));
  const next = nextIndex(event.key, options.indexOf(event.target as HTMLButtonElement), options.length);
  if (next === null) return;
  event.preventDefault();
  options[next].focus();
  options[next].click();
}

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
}

/** Tabs after the WAI-ARIA pattern. Only the active panel is rendered. */
export function Tabs({
  items,
  value,
  onChange,
  label,
}: {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const id = useId();
  const active = items.find((item) => item.value === value);
  return (
    <div className="hm-tabs">
      <div className="hm-tabs__list" role="tablist" aria-label={label} onKeyDown={(e) => moveSelection(e, "[role=tab]")}>
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            id={`${id}-tab-${item.value}`}
            className="hm-tabs__tab"
            aria-selected={item.value === value}
            aria-controls={item.value === value ? `${id}-panel` : undefined}
            tabIndex={item.value === value ? 0 : -1}
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {active && (
        <div
          key={active.value}
          id={`${id}-panel`}
          className="hm-tabs__panel"
          role="tabpanel"
          aria-labelledby={`${id}-tab-${active.value}`}
          tabIndex={0}
        >
          {active.content}
        </div>
      )}
    </div>
  );
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  /** Shown instead of the label, which stays as accessible name. */
  icon?: ReactNode;
}

/** Choice between a few short options, such as a time range. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div className="hm-segmented" role="radiogroup" aria-label={label} onKeyDown={(e) => moveSelection(e, "[role=radio]")}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          className="hm-segmented__option"
          aria-checked={option.value === value}
          aria-label={option.icon ? option.label : undefined}
          title={option.icon ? option.label : undefined}
          tabIndex={option.value === value ? 0 : -1}
          onClick={() => onChange(option.value)}
        >
          {option.icon ?? option.label}
        </button>
      ))}
    </div>
  );
}
