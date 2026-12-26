// Writes icons/*.svg and icons/theme.json from the tables below.
// Run `node scripts/build.mjs` after changing them; the tests fail when the files are stale.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";

// One system: a 24 by 24 grid, strokes of 2 with round ends and joins, no fill, as Mayoi's own icons.
// Each colour is [for dark windows, for light windows], all of one lightness per window kind.
export const COLOURS = {
  orange: ["#f99262", "#a84811"],
  yellow: ["#c6b236", "#786900"],
  green: ["#74c878", "#267d30"],
  teal: ["#31c8c9", "#047879"],
  blue: ["#7ab4fe", "#2769b7"],
  violet: ["#bf9bfe", "#7750b1"],
  pink: ["#fa86b6", "#a73b6d"],
  slate: ["#acb2b9", "#646970"],
};

const DROP = "M12 3c3.500 4.500 7 8 7 11.500a7 7 0 0 1-14 0C5 11 8.500 7.500 12 3Z";
/** A small circle, for the head of the snake. */
const ring = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

// File icons: a colour and the paths.
export const FILES = {
  php: ["violet", ["M9 6 3 12l6 6", "M14 8.5a3.500 3.500 0 1 1 5.500 2.900c-1.200.8-2 1.400-2 3.100", "M17.500 18.500h.01"]],
  twig: ["green", ["M9 4H8a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1", "M20 7l-7 10", "M13.500 8h.01", "M19.500 16h.01"]],
  html: ["orange", ["M7 8l-4 4 4 4", "M17 8l4 4-4 4", "M14 5l-4 14"]],
  tsx: ["blue", ["M3 4h18v16H3Z", "M3 9.500h18", "M10 9.500V20"]],
  js: ["yellow", ["M13 3 5 13.500h6L10 21l9-11.500h-6Z"]],
  python: ["blue", [ring(17.5, 6, 2.5), "M15 6C10 3 6 5.500 7.500 9.500S16.500 12 16.500 16.500 10 22 5 19"]],
  css: ["blue", [DROP]],
  scss: ["pink", [DROP, "M8.500 15c1.500-2.500 2.500-2.500 3.500-1s2 1.500 3.500-1"]],
  yaml: ["slate", ["M3 6h11", "M5 12h2", "M11 12h10", "M5 18h2", "M11 18h9"]],
  route: ["orange", ["M4 8h15", "M15 4l4 4-4 4", "M20 16H5", "M9 12l-4 4 4 4"]],
  test: ["teal", ["M2 13l4 4 9-10", "M12.500 16l1 1L22 7.500"]],
  feature: ["teal", ["M4 7l2 2 4-4", "M13 7h7", "M4 17l2 2 4-4", "M13 17h7"]],
  steps: ["teal", ["M3 19h6v-6h6V7h6"]],
};

const SHUT = ["M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"];
const OPEN = ["M3 18V6a2 2 0 0 1 2-2h4l2 3h6a2 2 0 0 1 2 2v2", "M3 18l3-7h16l-3 8a2 2 0 0 1-2 1H5a2 2 0 0 1-2-2Z"];

// Folder icons: a colour, the sign in the closed folder and the sign in the open one.
export const FOLDERS = {
  "folder-test": ["teal", ["M9 13l2 2 4-4"], ["M10 15.500l1.500 1.500 3.500-3.500"]],
  "folder-migrations": ["slate", ["M12 16.500v-6", "M9 13.500l3-3 3 3"], ["M12.500 17.500V14", "M10 16l2.500-2.500L15 16"]],
  "folder-workflows": ["violet", ["M10 10.500v6l5-3Z"], ["M10.500 13v5l4.500-2.500Z"]],
  "folder-subscribers": [
    "yellow",
    ["M9 16h6c-1-1-1-2-1-3.500a2 2 0 0 0-4 0c0 1.500 0 2.500-1 3.500Z"],
    ["M10 17.500h6c-1-1-1-1.500-1-3a2 2 0 0 0-4 0c0 1.500 0 2-1 3Z"],
  ],
};

const SCRIPTS = ["ts", "tsx", "js", "jsx", "mjs", "cjs"];

// Files by extension. Mayoi takes the longest one first, so a test or steps file keeps its own icon.
export const EXTENSIONS = {
  php: ["php", "phtml", "php8", "phpt"],
  twig: ["twig"],
  html: ["html", "htm"],
  tsx: ["tsx"],
  js: ["js", "jsx", "mjs", "cjs"],
  python: ["py", "pyw", "pyi"],
  css: ["css"],
  scss: ["scss", "sass"],
  yaml: ["yml", "yaml"],
  test: ["test", "spec"].flatMap((kind) => SCRIPTS.map((script) => `${kind}.${script}`)),
  feature: ["feature"],
  steps: ["steps.ts"],
};

// Files by name.
export const NAMES = {
  route: ["route.ts"],
};

// Folders by name; each has a closed and an open icon.
export const FOLDER_NAMES = {
  "folder-test": ["test", "tests", "__tests__", "e2e"],
  "folder-migrations": ["migrations", "migration-scripts"],
  "folder-workflows": ["workflows"],
  "folder-subscribers": ["subscribers"],
};

function svg(paths, colour) {
  const body = paths.map((d) => `<path d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${colour}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`;
}

function map(table, suffix) {
  return Object.fromEntries(Object.entries(table).flatMap(([icon, keys]) => keys.map((k) => [k, icon + suffix])));
}

function maps(suffix) {
  return {
    fileExtensions: map(EXTENSIONS, suffix),
    fileNames: map(NAMES, suffix),
    folderNames: map(FOLDER_NAMES, suffix),
    folderNamesExpanded: map(FOLDER_NAMES, "-open" + suffix),
  };
}

/** Every icon's id, colour name and paths. */
function icons() {
  return [
    ...Object.entries(FILES).map(([id, [colour, paths]]) => [id, colour, paths]),
    ...Object.entries(FOLDERS).flatMap(([id, [colour, shut, open]]) => [
      [id, colour, [...SHUT, ...shut]],
      [`${id}-open`, colour, [...OPEN, ...open]],
    ]),
  ];
}

/** The files the theme is made of: their paths from the repository's root and their text. */
export function build() {
  const files = {};
  const iconDefinitions = {};
  for (const [name, colour, paths] of icons()) {
    const [dark, light] = COLOURS[colour];
    for (const [id, hex] of [[name, dark], [name + "-light", light]]) {
      files[`icons/${id}.svg`] = svg(paths, hex);
      iconDefinitions[id] = { iconPath: `./${id}.svg` };
    }
  }
  const theme = { iconDefinitions, ...maps(""), light: maps("-light") };
  files["icons/theme.json"] = JSON.stringify(theme, null, 2) + "\n";
  return files;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  mkdirSync(join(root, "icons"), { recursive: true });
  for (const [path, text] of Object.entries(build())) writeFileSync(join(root, path), text);
}
