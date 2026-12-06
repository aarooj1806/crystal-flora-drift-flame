import { BrowserRouter, Route, Routes } from "react-router-dom";
import { pageByPath } from "./pages/registry";
import { RouterShell } from "./layouts/RouterShell";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RouterShell />}>
          <Route path="/" element={<HomePage />} />
          {Object.entries(pageByPath).map(([path, Page]) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
