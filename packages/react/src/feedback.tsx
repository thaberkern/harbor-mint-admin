import { dismissToast, getToasts, subscribeToasts, type ToastEntry } from "@harbor-mint/core";
import { useSyncExternalStore, type ReactNode } from "react";
import { cx, Icon } from "./util";

export interface AlertProps {
  tone?: "info" | "success" | "warning" | "danger";
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Message inside the page. Warnings and errors are announced by screen readers when they appear. */
export function Alert({ tone = "info", title, children, className }: AlertProps) {
  const urgent = tone === "danger" || tone === "warning";
  return (
    <div className={cx("hm-alert", `hm-alert--${tone}`, className)} role={urgent ? "alert" : "status"}>
      <Icon name={tone} className="hm-alert__icon" />
      <div className="hm-alert__body">
        {title && <div className="hm-alert__title">{title}</div>}
        {children}
      </div>
    </div>
  );
}

const NO_TOASTS: readonly ToastEntry[] = [];

/** Shows the messages created with `toast()`. Mount it once per app. */
export function Toaster({ label = "Notifications", dismissLabel = "Dismiss" }: { label?: string; dismissLabel?: string }) {
  const toasts = useSyncExternalStore(subscribeToasts, getToasts, () => NO_TOASTS);
  return (
    <div className="hm-toaster" role="region" aria-label={label} aria-live="polite">
      {toasts.map((entry) => (
        <div key={entry.id} className={`hm-toast hm-toast--${entry.tone}`}>
          <Icon name={entry.tone} className="hm-alert__icon" />
          <div className="hm-toast__body">
            <div className="hm-toast__title">{entry.title}</div>
            {entry.description && <div className="hm-toast__description">{entry.description}</div>}
          </div>
          <button type="button" className="hm-icon-btn" aria-label={dismissLabel} onClick={() => dismissToast(entry.id)}>
            <Icon name="close" />
          </button>
        </div>
      ))}
    </div>
  );
}
