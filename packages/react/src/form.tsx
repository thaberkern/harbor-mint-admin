import { createContext, useContext, useId, type ComponentProps, type ReactNode } from "react";
import { cx } from "./util";

interface FieldContext {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

const FieldControl = createContext<FieldContext | null>(null);

/** Connects a control to the label and message of the surrounding `Field`. */
function useFieldProps() {
  const field = useContext(FieldControl);
  if (!field) return {};
  return {
    id: field.id,
    "aria-describedby": field.describedBy,
    "aria-invalid": field.invalid || undefined,
    required: field.required || undefined,
  };
}

export interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  /** Replaces the hint and marks the control as invalid. */
  error?: ReactNode;
  required?: boolean;
  className?: string;
  /** Exactly one `Input`, `Select` or `Textarea`. */
  children: ReactNode;
}

export function Field({ label, hint, error, required = false, className, children }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error || hint;
  return (
    <div className={cx("hm-field", className)}>
      <label className="hm-field__label" htmlFor={id}>
        {label}
        {required && (
          <span className="hm-field__required" aria-hidden>
            {" *"}
          </span>
        )}
      </label>
      <FieldControl value={{ id, describedBy: message ? messageId : undefined, invalid: Boolean(error), required }}>
        {children}
      </FieldControl>
      {message && (
        <span id={messageId} className={error ? "hm-field__error" : "hm-field__hint"}>
          {message}
        </span>
      )}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cx("hm-input", className)} {...useFieldProps()} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cx("hm-input", className)} {...useFieldProps()} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cx("hm-input", className)} {...useFieldProps()} {...props} />;
}

export interface CheckProps extends Omit<ComponentProps<"input">, "type" | "role"> {
  label: ReactNode;
  hint?: ReactNode;
}

function Check({ label, hint, className, role, ...props }: CheckProps & { role?: "switch" }) {
  return (
    <label className={cx("hm-check", className)}>
      <input type="checkbox" role={role} {...props} />
      <span className="hm-check__text">
        <span>{label}</span>
        {hint && <span className="hm-check__hint">{hint}</span>}
      </span>
    </label>
  );
}

export function Checkbox(props: CheckProps) {
  return <Check {...props} />;
}

/** For settings that apply immediately. Inside a form with a save button use `Checkbox`. */
export function Switch(props: CheckProps) {
  return <Check {...props} role="switch" />;
}
