import { getTheme, setTheme, subscribeTheme, type ThemePreference } from "@harbor-mint/core";
import { useSyncExternalStore } from "react";
import { SegmentedControl } from "./tabs";
import { Icon } from "./util";

/** Current theme preference and its setter. */
export function useTheme(): [ThemePreference, (theme: ThemePreference) => void] {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "system" as const);
  return [theme, setTheme];
}

const DEFAULT_LABELS = { group: "Theme", light: "Light", dark: "Dark", system: "System" };

export function ThemeToggle({ labels = DEFAULT_LABELS }: { labels?: typeof DEFAULT_LABELS }) {
  const [theme, change] = useTheme();
  return (
    <SegmentedControl<ThemePreference>
      label={labels.group}
      value={theme}
      onChange={change}
      options={[
        { value: "light", label: labels.light, icon: <Icon name="sun" /> },
        { value: "dark", label: labels.dark, icon: <Icon name="moon" /> },
        { value: "system", label: labels.system, icon: <Icon name="monitor" /> },
      ]}
    />
  );
}
