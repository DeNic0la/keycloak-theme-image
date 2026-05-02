# patch-package scaffolding

This directory is intentionally present even when no patches exist yet.

The repo is wired so `patch-package` runs during `postinstall` before
`keycloakify sync-extensions`.

When a future Keycloakify kcContext generator change is needed:

1. Edit the relevant file in `node_modules/keycloakify/...`
2. Run `npx patch-package keycloakify`
3. Commit the generated patch file in this directory
