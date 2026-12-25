import type { ButtonVariant } from "@harbor-mint/core";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./util";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Disables the button and shows a spinner while keeping its width. */
  loading?: boolean;
}

/** Renders `type="button"` unless told otherwise, so it never submits a form by accident. */
export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx("hm-btn", `hm-btn--${variant}`, size === "sm" && "hm-btn--sm", className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {children}
      {loading && <span className="hm-spinner" aria-hidden />}
    </button>
  );
}

export interface IconButtonProps extends Omit<ComponentProps<"button">, "children"> {
  /** Accessible name, also shown as tooltip. */
  label: string;
  icon: ReactNode;
  tone?: "neutral" | "danger";
}

export function IconButton({ label, icon, tone = "neutral", className, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={cx("hm-icon-btn", tone === "danger" && "hm-icon-btn--danger", className)}
      aria-label={label}
      title={label}
      {...props}
    >
      {icon}
    </button>
  );
}
