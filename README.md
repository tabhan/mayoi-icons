# tabhan-icons

A [Mayoi](https://github.com/sorrycc/Mayoi) plugin that is only a file icon theme, **Tab's Icons**. It gives icons to
the files and folders below, in a colour for dark windows and a darker one for light windows. Every other file and
folder keeps Mayoi's built-in icon. The plugin has no code: nothing runs, and nothing is written in your projects.

The icons are original line drawings on one system, matching Mayoi's own: a 24 by 24 grid, strokes of 2 with round
ends, no fill.

## Files

| Icon | | Files |
| --- | --- | --- |
| <img src="icons/php.svg" width="16" height="16" alt="PHP"> | PHP | `*.php`, `*.phtml`, `*.php8`, `*.phpt` |
| <img src="icons/twig.svg" width="16" height="16" alt="Twig"> | Twig | `*.twig` |
| <img src="icons/html.svg" width="16" height="16" alt="HTML"> | HTML | `*.html`, `*.htm` |
| <img src="icons/tsx.svg" width="16" height="16" alt="TSX"> | TSX | `*.tsx` |
| <img src="icons/js.svg" width="16" height="16" alt="JavaScript"> | JavaScript | `*.js`, `*.jsx`, `*.mjs`, `*.cjs` |
| <img src="icons/python.svg" width="16" height="16" alt="Python"> | Python | `*.py`, `*.pyw`, `*.pyi` |
| <img src="icons/css.svg" width="16" height="16" alt="CSS"> | CSS | `*.css` |
| <img src="icons/scss.svg" width="16" height="16" alt="SCSS"> | SCSS, Sass | `*.scss`, `*.sass` |
| <img src="icons/yaml.svg" width="16" height="16" alt="YAML"> | YAML | `*.yml`, `*.yaml` |
| <img src="icons/route.svg" width="16" height="16" alt="API route"> | API route | `route.ts` |
| <img src="icons/test.svg" width="16" height="16" alt="Test"> | Test | `*.test.*` and `*.spec.*` with `ts`, `tsx`, `js`, `jsx`, `mjs`, `cjs` |
| <img src="icons/feature.svg" width="16" height="16" alt="Feature"> | Gherkin feature | `*.feature` |
| <img src="icons/steps.svg" width="16" height="16" alt="Steps"> | Step definitions | `*.steps.ts` |

Other TypeScript files (`*.ts`, `*.d.ts`) keep Mayoi's icon.

## Folders

Each has a closed and an open icon.

| Icon | | Folder names |
| --- | --- | --- |
| <img src="icons/folder-test.svg" width="16" height="16" alt="Test folder"> | Tests | `test`, `tests`, `__tests__`, `e2e` |
| <img src="icons/folder-migrations.svg" width="16" height="16" alt="Migrations folder"> | Migrations | `migrations`, `migration-scripts` |
| <img src="icons/folder-workflows.svg" width="16" height="16" alt="Workflows folder"> | Workflows | `workflows` |
| <img src="icons/folder-subscribers.svg" width="16" height="16" alt="Subscribers folder"> | Subscribers | `subscribers` |

## Requirements

Mayoi 0.23.7 or later, the first with plugin icon themes. Git, which `mayoi plugin install` runs.

## Install

Install it on the computer that runs Mayoi. It draws the icons, so SSH hosts need nothing, also for folders you open
over SSH. In a terminal of that computer (not a terminal of an SSH folder):

```sh
mayoi plugin install tabhan/mayoi-icons
```

Without the `mayoi` command, choose **Plugins → Manage Plugins…** and install from the Git URL
`https://github.com/tabhan/mayoi-icons`. To get the command, choose **File → Install 'mayoi' Command** (Homebrew
installs it with the app).

## Choose the theme

Installing does not choose it. Choose **View → Theme → File Icon Theme → Tab's Icons**, or run:

```sh
mayoi settings set iconTheme=tabhan-icons.icons
```

which writes `"iconTheme": "tabhan-icons.icons"` to Mayoi's `settings.json`
(`~/Library/Application Support/Mayoi/settings.json` on macOS). To go back to Mayoi's own icons:

```sh
mayoi settings unset iconTheme
```

## Update

```sh
mayoi plugin update tabhan-icons
```

The `main` branch holds only released versions. `mayoi plugin install tabhan/mayoi-icons@v1.0.1` stays on that
release, and `@develop` follows the development branch. `mayoi plugin remove tabhan-icons` removes the plugin.

## Limits

- A theme matches names and extensions, never the content. It cannot give an icon to "any file in this folder".
- A folder name gets its icon wherever it appears, in every project.
- A test or steps file takes its own icon before that of its extension: `a.test.js` is a test, not JavaScript.
- Only one file icon theme is active at a time. With another one chosen, you do not get these icons.
- Theme icons keep their own colours; they do not follow Mayoi's accent colour.
- To give another file or folder one of these icons, use Mayoi's `iconThemeAssociations` setting with an icon's file
  name without `.svg`, such as `test` or `folder-test`. An association applies in dark and light windows.

## Development

```sh
node scripts/build.mjs   # write icons/*.svg and icons/theme.json after changing the tables in it
npm test                 # the manifest, the theme and the icon files agree
mayoi plugin dev         # load the plugin from this folder; it reloads on save
```
