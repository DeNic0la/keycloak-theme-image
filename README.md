# keycloak-theme-image

Keycloakify-based custom theme for the `keycloak-theme-image` realm UI.

## Theme Scope

- `login`: custom React login theme
- `account`: Keycloak account `Single-Page` implementation with PatternFly token reskin
- `email`: native Keycloak email templates with a shared branded HTML wrapper

## Keycloak 26 Targeting

This repo is configured for Keycloak 26.

- `accountThemeImplementation` stays `"Single-Page"`
- for this account mode, Keycloakify accepts only `"22-to-25"` and `"all-other-versions"` as `keycloakVersionTargets`
- this repo disables `"22-to-25"` and builds only `"all-other-versions"`

Expected packaged output:

- `dist_keycloak/keycloak-theme-for-kc-all-other-versions.jar`

## Commands

- `pnpm dev`: local Vite development
- `pnpm build`: type-check and build the app
- `pnpm lint`: run ESLint
- `pnpm build-keycloak-theme`: build the web app, then package the Keycloak theme jar

Before shipping changes, run:

```bash
pnpm lint
pnpm build
pnpm build-keycloak-theme
```

## patch-package Scaffolding

`patch-package` is installed and runs during `postinstall` before `keycloakify sync-extensions`.

This repo does not currently patch Keycloakify behavior. The scaffolding exists so future kcContext generator changes can be captured in `patches/`.

If you later need a real kcContext generator override:

1. Edit the relevant file under `node_modules/keycloakify/...`
2. Run `npx patch-package keycloakify`
3. Commit the generated patch file in `patches/`

For kcContext generator customization, the usual target is the Keycloakify Freemarker declaration template that generates `window.kcContext`.

## Design Direction

- `login` and `account` follow the `jungschi.denic0la.ch` brand direction
- `email` leans closer to the calmer editorial look from `jungscharluzern.ch`
- `login` and `account` share tokens, but `email` stays email-safe and table-based
