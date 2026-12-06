import type { ReactNode } from "react";
import { ROLE_LABEL, screensForRole, type AppRole } from "../content/screens";
import { HealthStatus } from "../components/HealthStatus";

const roles: AppRole[] = ["customer", "courier", "admin"];

function roleFromPath(pathname: string): AppRole | null {
  if (pathname.startsWith("/customer")) return "customer";
  if (pathname.startsWith("/courier")) return "courier";
  if (pathname.startsWith("/admin")) return "admin";
  return null;
}

export function Shell({ pathname, children }: { pathname: string; children: ReactNode }) {
  const activeRole = roleFromPath(pathname);
  const sideScreens = activeRole ? screensForRole(activeRole) : [];

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <a className="brand" href="/">
          <span className="mark" aria-hidden="true">CC</span>
          <span>
            <span className="brand-name">Campus Connect</span>
            <span className="brand-sub">Student last-mile · Phase 1</span>
          </span>
        </a>
        <nav className="role-switch" aria-label="Demo role switcher">
          {roles.map((role) => {
            const href = screensForRole(role)[0]?.path ?? "/";
            const current = roleFromPath(pathname) === role;
            return (
              <a key={role} href={href} aria-current={current ? "page" : undefined}>
                {ROLE_LABEL[role]}
              </a>
            );
          })}
        </nav>
        <div className="topbar-spacer" />
        <HealthStatus />
      </header>
      <div className="body">
        <nav className="sidenav" aria-label={activeRole ? `${ROLE_LABEL[activeRole]} screens` : "Roles"}>
          {activeRole ? (
            <>
              <p>{ROLE_LABEL[activeRole]}</p>
              {sideScreens.map((screen) => (
                <a key={screen.id} href={screen.path} aria-current={pathname === screen.path ? "page" : undefined}>
                  {screen.title}
                </a>
              ))}
            </>
          ) : (
            <>
              <p>Roles</p>
              {roles.map((role) => (
                <a key={role} href={screensForRole(role)[0]?.path ?? "/"}>
                  {ROLE_LABEL[role]}
                </a>
              ))}
            </>
          )}
        </nav>
        <main id="main" className="content">
          {children}
        </main>
      </div>
    </div>
  );
}
