import { useEffect, useId, useRef, useState, type ComponentProps, type ElementType, type ReactNode } from "react";
import { cx, Icon } from "./util";

export interface AppShellProps {
  /** Logo and product name. */
  brand: ReactNode;
  brandHref?: string;
  /** `NavItem` and `NavDivider` elements. */
  nav: ReactNode;
  /** Pinned to the bottom of the sidebar, for example the signed-in user. */
  footer?: ReactNode;
  children: ReactNode;
  navLabel?: string;
  menuLabel?: string;
}

/** Page frame with a navy sidebar that turns into a top bar with a menu below 768px. */
export function AppShell({
  brand,
  brandHref = "/",
  nav,
  footer,
  children,
  navLabel = "Main",
  menuLabel = "Menu",
}: AppShellProps) {
  const [open, setOpen] = useState(false);
  const side = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!side.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="hm-shell">
      <header className="hm-shell__side" ref={side}>
        <a className="hm-shell__brand" href={brandHref}>
          {brand}
        </a>
        <button
          ref={burger}
          type="button"
          className="hm-shell__burger"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <div id={panelId} className="hm-shell__panel" data-open={open}>
          <nav
            className="hm-shell__nav"
            aria-label={navLabel}
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setOpen(false);
            }}
          >
            {nav}
          </nav>
          {footer && <div className="hm-shell__footer">{footer}</div>}
        </div>
      </header>
      <main className="hm-shell__main">{children}</main>
    </div>
  );
}

export type NavItemProps<T extends ElementType = "a"> = {
  /** Link component of your router. Defaults to `a`. */
  as?: T;
  icon?: ReactNode;
  active?: boolean;
  children: ReactNode;
} & Omit<ComponentProps<T>, "as" | "children">;

export function NavItem<T extends ElementType = "a">({
  as,
  icon,
  active,
  className,
  children,
  ...props
}: NavItemProps<T>) {
  const Component: ElementType = as ?? "a";
  return (
    <Component className={cx("hm-nav-item", className)} aria-current={active ? "page" : undefined} {...props}>
      {icon}
      {children}
    </Component>
  );
}

export function NavDivider() {
  return <hr className="hm-nav-divider" />;
}
