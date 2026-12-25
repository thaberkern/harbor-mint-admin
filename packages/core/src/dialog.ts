/** Where the focus goes when a dialog opens, best match first. */
const INITIAL_FOCUS = [
  "[autofocus]",
  ".hm-dialog__body :is(input, select, textarea, button, a[href]):not(:disabled)",
  ".hm-dialog__footer button:not(:disabled)",
];

/**
 * Opens or closes a native dialog so that it matches the wanted state.
 * On its own the browser would focus the close button, because it comes first.
 */
export function syncDialog(dialog: HTMLDialogElement, open: boolean): void {
  if (!open) {
    if (dialog.open) dialog.close();
    return;
  }
  if (dialog.open) return;
  dialog.showModal();
  for (const selector of INITIAL_FOCUS) {
    const target = dialog.querySelector<HTMLElement>(selector);
    if (target) return target.focus();
  }
}
