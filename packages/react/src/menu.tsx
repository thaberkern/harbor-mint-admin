import { connectMenu, handleMenuKeydown, type MenuItem } from "@harbor-mint/core";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cx } from "./util";

export interface MenuProps {
  /** Accessible name of the trigger and the menu. */
  label: string;
  /** Content of the trigger. An icon gives a compact trigger, see `iconOnly`. */
  trigger: ReactNode;
  iconOnly?: boolean;
  items: (MenuItem & { icon?: ReactNode })[];
  align?: "start" | "end";
}

/** Action menu in the browser's top layer, so tables and cards never clip it. */
export function Menu({ label, trigger, iconOnly = false, items, align = "end" }: MenuProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (button.current && menu.current) return connectMenu(button.current, menu.current, align);
  }, [align]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={iconOnly ? "hm-icon-btn" : "hm-btn hm-btn--secondary"}
        aria-label={iconOnly ? label : undefined}
        title={iconOnly ? label : undefined}
        aria-haspopup="menu"
        popoverTarget={id}
      >
        {trigger}
      </button>
      <div
        ref={menu}
        id={id}
        popover="auto"
        role="menu"
        aria-label={label}
        className="hm-menu"
        onKeyDown={(event) => handleMenuKeydown(event.nativeEvent, event.currentTarget)}
      >
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            role="menuitem"
            tabIndex={-1}
            className={cx("hm-menu__item", item.danger && "hm-menu__item--danger")}
            disabled={item.disabled}
            onClick={() => {
              menu.current?.hidePopover();
              button.current?.focus();
              item.onSelect();
            }}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </>
  );
}
