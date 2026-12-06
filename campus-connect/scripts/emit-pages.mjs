import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const source = readFileSync(join(root, "frontend/src/content/screens.ts"), "utf8");
const blocks = [...source.matchAll(/id: "([^"]+)",[\s\S]*?path: "([^"]+)"/g)];
if (blocks.length !== 34) {
  throw new Error(`Expected 34 screens, found ${blocks.length}`);
}

function componentName(id) {
  const slug = id.replace(/^(customer|courier|admin)-/, "");
  const name = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return `${name}Page`;
}

const registryImports = [];
const registryEntries = [];

for (const [, id, path] of blocks) {
  const role = id.split("-")[0];
  const localName = componentName(id);
  const pageFile = join(root, "frontend/src/pages", role, `${localName}.tsx`);
  mkdirSync(dirname(pageFile), { recursive: true });
  writeFileSync(
    pageFile,
    `import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("${id}");

export function ${localName}() {
  return <ScreenView screen={screen} />;
}
`,
  );

  const seen = registryEntries.some((entry) => entry.endsWith(`${localName},`));
  const importName = seen ? `${role[0].toUpperCase()}${role.slice(1)}${localName}` : localName;
  const importLine =
    importName === localName
      ? `import { ${localName} } from "./${role}/${localName}";`
      : `import { ${localName} as ${importName} } from "./${role}/${localName}";`;
  registryImports.push(importLine);
  registryEntries.push(`  "${path}": ${importName},`);

  const routeFile = join(root, "../src/routes", `${path.slice(1)}.tsx`);
  mkdirSync(dirname(routeFile), { recursive: true });
  writeFileSync(
    routeFile,
    `import { createFileRoute } from "@tanstack/react-router";
import { ${localName} } from "@cc/pages/${role}/${localName}";

export const Route = createFileRoute("${path}")({
  component: ${localName},
});
`,
  );
}

writeFileSync(
  join(root, "frontend/src/pages/registry.ts"),
  `${registryImports.join("\n")}
import type { ComponentType } from "react";

export const pageByPath: Record<string, ComponentType> = {
${registryEntries.join("\n")}
};
`,
);

console.log(`Wrote ${blocks.length} pages and routes`);
