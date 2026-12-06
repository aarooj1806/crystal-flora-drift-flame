import { Outlet, useLocation } from "react-router-dom";
import { Shell } from "./Shell";

export function RouterShell() {
  const { pathname } = useLocation();
  return (
    <Shell pathname={pathname}>
      <Outlet />
    </Shell>
  );
}
