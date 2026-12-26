import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build, EXTENSIONS, FOLDER_NAMES, NAMES } from "../scripts/build.mjs";

const repo = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(join(repo, path), "utf8");
const manifest = JSON.parse(read("plugin.json"));
const themePath = manifest.contributes.iconThemes[0].path;
const theme = JSON.parse(read(themePath));
const KEYS = ["fileExtensions", "fileNames", "folderNames", "folderNamesExpanded"];

test("the manifest declares one icon theme and no code", () => {
  assert.equal(manifest.name, "tabhan-icons");
  assert.equal(manifest.main, undefined);
  assert.deepEqual(Object.keys(manifest.contributes), ["iconThemes"]);
  assert.equal(manifest.contributes.iconThemes.length, 1);
  assert.ok(manifest.contributes.iconThemes[0].id.startsWith(manifest.name + "."));
  assert.equal(manifest.mayoi, ">=0.23.7");
});

test("the committed files are current (run node scripts/build.mjs)", () => {
  const files = build();
  for (const [path, text] of Object.entries(files)) assert.equal(read(path), text, path);
  const committed = readdirSync(join(repo, "icons")).map((f) => `icons/${f}`);
  assert.deepEqual(committed.sort(), Object.keys(files).sort());
});

test("every icon file exists and every mapping names a defined icon", () => {
  for (const def of Object.values(theme.iconDefinitions)) {
    assert.match(read(join(dirname(themePath), def.iconPath)), /^<svg [^>]*viewBox="0 0 24 24"[^>]*stroke-width="2"/);
  }
  const used = new Set();
  for (const maps of [theme, theme.light]) {
    for (const id of KEYS.flatMap((key) => Object.values(maps[key]))) {
      assert.ok(theme.iconDefinitions[id], id);
      used.add(id);
    }
  }
  assert.deepEqual([...used].sort(), Object.keys(theme.iconDefinitions).sort());
});

test("light windows cover the same files and folders as dark ones", () => {
  for (const key of KEYS) {
    assert.deepEqual(Object.keys(theme.light[key]), Object.keys(theme[key]));
    for (const [name, id] of Object.entries(theme[key])) assert.equal(theme.light[key][name], id + "-light", name);
  }
});

test("every named folder has a closed and an open icon", () => {
  assert.deepEqual(Object.keys(theme.folderNamesExpanded), Object.keys(theme.folderNames));
  for (const [name, id] of Object.entries(theme.folderNames)) assert.equal(theme.folderNamesExpanded[name], id + "-open", name);
});

test("test and steps files are claimed by their longer extension", () => {
  assert.equal(theme.fileExtensions["test.tsx"], "test");
  assert.equal(theme.fileExtensions["spec.mjs"], "test");
  assert.equal(theme.fileExtensions["steps.ts"], "steps");
  assert.equal(theme.fileNames["route.ts"], "route");
});

test("other files and folders keep Mayoi's icons", () => {
  for (const maps of [theme, theme.light]) {
    for (const key of ["file", "folder", "folderExpanded", "languageIds"]) assert.equal(maps[key], undefined, key);
  }
  assert.equal(theme.fileExtensions.ts, undefined);
});

test("nothing is claimed twice, and keys are ones Mayoi can match", () => {
  for (const table of [EXTENSIONS, NAMES, FOLDER_NAMES]) {
    const keys = Object.values(table).flat();
    assert.equal(new Set(keys).size, keys.length);
    // Mayoi matches names in lower case.
    for (const key of keys) assert.equal(key, key.toLowerCase());
  }
});
