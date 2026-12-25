import { AppShell, Avatar, NavDivider, NavItem, Toaster } from "@harbor-mint/react";
import { LayoutDashboard, Settings, Users } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "../../shared/logo.svg";
import { Overview } from "./overview";
import { SettingsPage } from "./settings";
import { UsersPage } from "./users";

/** Minimal hash routing. Replace it with your router and pass its link through `NavItem as={Link}`. */
function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return hash;
}

export function App() {
  const hash = useHash();
  const page = hash === "#/users" || hash === "#/settings" ? hash : "#/";
  return (
    <>
      <AppShell
        brandHref="#/"
        brand={
          <>
            <img src={logo} alt="" />
            Harbor Mint
          </>
        }
        nav={
          <>
            <NavItem href="#/" active={page === "#/"} icon={<LayoutDashboard aria-hidden />}>
              Overview
            </NavItem>
            <NavItem href="#/users" active={page === "#/users"} icon={<Users aria-hidden />}>
              Users
            </NavItem>
            <NavDivider />
            <NavItem href="#/settings" active={page === "#/settings"} icon={<Settings aria-hidden />}>
              Settings
            </NavItem>
          </>
        }
        footer={
          <div className="flex items-center gap-3 px-2 text-sm">
            <Avatar name="Mara Lindqvist" />
            Mara Lindqvist
          </div>
        }
      >
        {page === "#/" && <Overview />}
        {page === "#/users" && <UsersPage />}
        {page === "#/settings" && <SettingsPage />}
      </AppShell>
      <Toaster />
    </>
  );
}
