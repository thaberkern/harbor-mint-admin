import { syncDialog } from "@harbor-mint/core";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "./util";

export interface DialogProps {
  open: boolean;
  /** Called for Escape, the close button and a click on the backdrop. */
  onClose: () => void;
  title: ReactNode;
  children?: ReactNode;
  /** Action buttons. */
  footer?: ReactNode;
  closeLabel?: string;
}

/** Modal dialog on the native `<dialog>` element, which handles focus and the inert background. */
export function Dialog({ open, onClose, title, children, footer, closeLabel = "Close" }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (ref.current) syncDialog(ref.current, open);
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="hm-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        // The browser may close the dialog itself, for example on a second Escape
        if (event.target === event.currentTarget && open) onClose();
      }}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <>
          <div className="hm-dialog__header">
            <h2 id={titleId} className="hm-dialog__title">
              {title}
            </h2>
            <button type="button" className="hm-icon-btn" aria-label={closeLabel} onClick={onClose}>
              <Icon name="close" />
            </button>
          </div>
          <div className="hm-dialog__body">{children}</div>
          {footer && <div className="hm-dialog__footer">{footer}</div>}
        </>
      )}
    </dialog>
  );
}
