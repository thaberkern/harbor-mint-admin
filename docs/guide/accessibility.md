# Accessibility

## What the components take care of

- **Keyboard:** Tabs, segmented controls and menus move with the arrow keys, Home and End. Escape closes dialogs and menus and returns the focus.
- **Names:** `IconButton`, `Menu`, `DataTable`, `Tabs`, `Progress` and the charts require a `label`.
- **Forms:** `Field` connects label, hint and error with its control.
- **Focus:** Every interactive element shows a clear focus ring. A dialog focuses the first control of its content, or the first footer button when there is none.
- **Charts:** Values can be read with the arrow keys and as a table.
- **Motion:** Animations are reduced when the system asks for it.

## What stays with you

- **Color is never the only signal.** Badges and changes carry text. Keep it meaningful: "Overdue" instead of just a red dot.
- **Put the safe choice first in confirmation dialogs.** It receives the focus.
- **Keep the heading order.** `PageHeader` renders an `h1`, `Card` titles are `h2`.
- **Translate the built-in texts.** Components with their own words have props for them, for example `closeLabel`, `menuLabel`, `tableLabel` and `labels`.

The components have automated tests for keyboard and ARIA behavior. They have not been through a formal audit with screen readers.
