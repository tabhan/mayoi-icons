// Writes icons/*.svg and icons/theme.json from the tables below.
// Run `node scripts/build.mjs` after changing them; the tests fail when the files are stale.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";

// Every icon is drawn for this theme: strokes on a 24 by 24 view, with a
// colour for dark windows and a darker one for light windows.
export const ICONS = {
  // The PHP opening tag, "<?".
  php: {
    dark: "#a78bfa",
    light: "#6d3fd1",
    paths: ["M10 5 3 12l7 7", "M14 8c0-4 7-4 7 0 0 3-3.5 3-3.5 6.5", "M17.5 19h.01"],
  },
  // The Twig tag, "{%".
  twig: {
    dark: "#7ccf5a",
    light: "#3a7d1e",
    paths: [
      "M9 3C6 3 6.500 6 6.5 8.500S5 12 3 12c2 0 3.5 1 3.500 3.500S6 21 9 21",
      "M21 7l-8 10",
      "M13.5 8h.01",
      "M20.5 16h.01",
    ],
  },
  // Symfony configuration: three sliders.
  symfony: {
    dark: "#4fc4cf",
    light: "#0f6f7a",
    paths: ["M3 5h18", "M3 12h18", "M3 19h18", "M15 2.5v5", "M8 9.5v5", "M13 16.5v5"],
  },
  // Oro configuration: a hexagon around two lines.
  oro: {
    dark: "#f0a43c",
    light: "#a85f00",
    paths: ["M12 2 21 7v10l-9 5-9-5V7Z", "M8 10h8", "M8 14h8"],
  },
  // TypeScript tests: a test flask with liquid in it.
  test: {
    dark: "#5aa9f5",
    light: "#1b66b8",
    paths: ["M7 3h10", "M9 3v6l-5 9.500a1.700 1.700 0 0 0 1.500 2.500h13a1.700 1.700 0 0 0 1.500-2.500L15 9V3", "M7 15h10"],
  },
};

// Files by extension.
export const EXTENSIONS = {
  php: ["php", "phtml", "php8", "phpt"],
  twig: ["twig"],
  test: ["test.ts", "spec.ts", "test.tsx", "spec.tsx"],
};

// Symfony files whose names are enough.
const SYMFONY_NAMES = [
  "services.yml",
  "services.yaml",
  "services_dev.yml",
  "services_dev.yaml",
  "services_prod.yml",
  "services_prod.yaml",
  "services_test.yml",
  "services_test.yaml",
  "routing.yml",
  "routing.yaml",
  "routing_dev.yml",
  "routes.yml",
  "routes.yaml",
];

// Symfony files whose names mean something only in a config folder.
const SYMFONY_CONFIG = [
  "config/config.yml",
  "config/config_dev.yml",
  "config/config_prod.yml",
  "config/config_test.yml",
  "config/parameters.yml",
  "config/security.yml",
  "config/validation.yml",
  "config/validation.yaml",
  ...["cache", "doctrine", "framework", "mailer", "messenger", "monolog", "routing", "security", "translation", "twig", "validator"].map(
    (name) => `config/packages/${name}.yaml`,
  ),
];

// The files of Resources/config/oro.
const ORO_NAMES = [
  "acl_categories",
  "acls",
  "actions",
  "address_format",
  "api",
  "api_frontend",
  "app",
  "assets",
  "attributes",
  "bundles",
  "cache_metadata",
  "channels",
  "charts",
  "configurable_permissions",
  "dashboards",
  "datagrids",
  "entity",
  "entity_config",
  "entity_extend",
  "entity_hidden_fields",
  "features",
  "help",
  "integrations",
  "jsmodules",
  "lazy_services",
  "locale_data",
  "name_format",
  "navigation",
  "organization_types",
  "permissions",
  "placeholders",
  "processes",
  "query_designer",
  "routing",
  "sanitize",
  "search",
  "system_configuration",
  "twig",
  "website_search",
  "websocket_routing",
  "workflows",
];

// Files by name or by the end of their path.
export const NAMES = {
  symfony: [...SYMFONY_NAMES, ...SYMFONY_CONFIG],
  oro: ORO_NAMES.map((name) => `config/oro/${name}.yml`),
};

function svg(paths, colour) {
  const body = paths.map((d) => `<path d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${colour}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`;
}

function map(table, suffix) {
  return Object.fromEntries(Object.entries(table).flatMap(([icon, keys]) => keys.map((k) => [k, icon + suffix])));
}

/** The files the theme is made of: their paths from the repository's root and their text. */
export function build() {
  const files = {};
  const iconDefinitions = {};
  for (const [name, { dark, light, paths }] of Object.entries(ICONS)) {
    for (const [id, colour] of [[name, dark], [name + "-light", light]]) {
      files[`icons/${id}.svg`] = svg(paths, colour);
      iconDefinitions[id] = { iconPath: `./${id}.svg` };
    }
  }
  const theme = {
    iconDefinitions,
    fileExtensions: map(EXTENSIONS, ""),
    fileNames: map(NAMES, ""),
    light: { fileExtensions: map(EXTENSIONS, "-light"), fileNames: map(NAMES, "-light") },
  };
  files["icons/theme.json"] = JSON.stringify(theme, null, 2) + "\n";
  return files;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  for (const [path, text] of Object.entries(build())) writeFileSync(join(root, path), text);
}
