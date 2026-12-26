# tabhan-icons

A [Mayoi](https://github.com/sorrycc/Mayoi) plugin that is only a file icon theme, **Tab's Icons**. It gives icons to
the files below, in a colour for dark windows and a darker one for light windows. Every other file and every folder
keeps Mayoi's built-in icon. The plugin has no code: nothing runs, and nothing is written in your projects.

## What it covers

| Icon | Files |
| --- | --- |
| <img src="icons/php.svg" width="16" height="16" alt=""> PHP (`<?`, purple) | `*.php`, `*.phtml`, `*.php8`, `*.phpt` |
| <img src="icons/twig.svg" width="16" height="16" alt=""> Twig (`{%`, green) | `*.twig` |
| <img src="icons/symfony.svg" width="16" height="16" alt=""> Symfony configuration (sliders, teal) | `services.yml`, `services.yaml`, the `services_dev`, `services_prod` and `services_test` forms of both, `routing.yml`, `routing.yaml`, `routing_dev.yml`, `routes.yml`, `routes.yaml` anywhere |
| | `config/config.yml` and its `_dev`, `_prod`, `_test` forms, `config/parameters.yml`, `config/security.yml`, `config/validation.yml` (or `.yaml`) |
| | `config/packages/` `cache`, `doctrine`, `framework`, `mailer`, `messenger`, `monolog`, `routing`, `security`, `translation`, `twig`, `validator` (`.yaml`) |
| <img src="icons/oro.svg" width="16" height="16" alt=""> Oro configuration (hexagon, orange) | In a `config/oro/` folder (such as `Resources/config/oro/`): `acl_categories`, `acls`, `actions`, `address_format`, `api`, `api_frontend`, `app`, `assets`, `attributes`, `bundles`, `cache_metadata`, `channels`, `charts`, `configurable_permissions`, `dashboards`, `datagrids`, `entity`, `entity_config`, `entity_extend`, `entity_hidden_fields`, `features`, `help`, `integrations`, `jsmodules`, `lazy_services`, `locale_data`, `name_format`, `navigation`, `organization_types`, `permissions`, `placeholders`, `processes`, `query_designer`, `routing`, `sanitize`, `search`, `system_configuration`, `twig`, `website_search`, `websocket_routing`, `workflows` (`.yml`) |
| <img src="icons/test.svg" width="16" height="16" alt=""> TypeScript tests (flask, blue) | `*.test.ts`, `*.spec.ts`, `*.test.tsx`, `*.spec.tsx` |

Names are matched in any case. A `routing.yml` in `config/oro/` takes the Oro icon, any other the Symfony one.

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

The `main` branch holds only released versions. `mayoi plugin install tabhan/mayoi-icons@v1.0.0` stays on that
release, and `@develop` follows the development branch. `mayoi plugin remove tabhan-icons` removes the plugin.

## Limits

- A theme matches names, extensions and the end of a path, never the content. A YAML file with another name keeps
  Mayoi's icon, even if it configures services or Oro; so do the files of the folders under `config/oro/`, such as
  `config/oro/workflows/`, whose names are free.
- Only one file icon theme is active at a time. With another one chosen, you do not get these icons.
- A place that shows a file's name without its folder cannot tell the `config/` entries, so it shows Mayoi's icon.
- To give another file one of these icons, use Mayoi's `iconThemeAssociations` setting with the ids `php`, `twig`,
  `symfony`, `oro` and `test` (`-light` added for the light colour). An association applies in dark and light windows.

## Development

```sh
node scripts/build.mjs   # write icons/*.svg and icons/theme.json after changing the tables in it
npm test                 # the manifest, the theme and the icon files agree
mayoi plugin dev         # load the plugin from this folder; it reloads on save
```
