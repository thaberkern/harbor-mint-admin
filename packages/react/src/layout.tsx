import { initials, type Tone } from "@harbor-mint/core";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./util";

export function PageHeader({ title, subtitle, actions }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="hm-page-header">
      <div>
        <h1 className="hm-page-header__title">{title}</h1>
        {subtitle && <p className="hm-page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="hm-page-header__actions">{actions}</div>}
    </div>
  );
}

export interface CardProps extends Omit<ComponentProps<"section">, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function Card({ title, description, actions, className, children, ...props }: CardProps) {
  return (
    <section className={cx("hm-card", className)} {...props}>
      {(title || description || actions) && (
        <div className="hm-card__header">
          <div>
            {title && <h2 className="hm-card__title">{title}</h2>}
            {description && <p className="hm-card__description">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children && <div className="hm-card__body">{children}</div>}
    </section>
  );
}

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  /** Formatted change including its sign, for example "+4.2%". */
  delta?: string;
  /** Whether the change is good or bad. Independent of its sign. */
  deltaTone?: "positive" | "negative" | "neutral";
  hint?: ReactNode;
  /** Usually a `Sparkline`. */
  children?: ReactNode;
}

export function StatCard({ label, value, delta, deltaTone = "neutral", hint, children }: StatCardProps) {
  return (
    <div className="hm-card hm-stat">
      <div className="hm-stat__label">{label}</div>
      <div className="hm-stat__value">{value}</div>
      {(delta || hint) && (
        <div className="hm-stat__meta">
          {delta && (
            <span
              className={cx(
                "hm-stat__delta",
                deltaTone === "positive" && "hm-stat__delta--pos",
                deltaTone === "negative" && "hm-stat__delta--neg",
              )}
            >
              {delta}
            </span>
          )}
          {hint && <span>{hint}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

export function Badge({ tone = "neutral", className, ...props }: ComponentProps<"span"> & { tone?: Tone }) {
  return <span className={cx("hm-badge", `hm-badge--${tone}`, className)} {...props} />;
}

export function EmptyState({ title, actions, children }: { title?: ReactNode; actions?: ReactNode; children?: ReactNode }) {
  return (
    <div className="hm-empty">
      {title && <div className="hm-empty__title">{title}</div>}
      {children && <div>{children}</div>}
      {actions && <div className="hm-empty__actions">{actions}</div>}
    </div>
  );
}

/** Placeholder while content loads. Size it with `style` or a utility class. */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx("hm-skeleton", className)} aria-hidden {...props} />;
}

export function Progress({ value, max = 100, label }: { value: number; max?: number; label: string }) {
  const share = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="hm-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <div className="hm-progress__bar" style={{ width: `${share}%` }} />
    </div>
  );
}

/** Decorative: show the name as text next to it. */
export function Avatar({ name, src }: { name: string; src?: string }) {
  return (
    <span className="hm-avatar" aria-hidden>
      {src ? <img src={src} alt="" /> : initials(name)}
    </span>
  );
}
