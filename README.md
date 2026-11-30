# @dune/plugin-api

The contract between [Dune CMS](https://getdune.org) and its plugins, as types.

A leaf package: no dependency on `@dune/core` or `@dune/theme-api`. Core imports
it and type-tests that what it hands a plugin is assignable to these
declarations, and that what a plugin hands in is accepted by core.

## Using it in a plugin

Pin an exact version, and tell core what that version needs (1.4.0 or later):

```json
{ "imports": { "@dune/plugin-api": "jsr:@dune/plugin-api@1.4.0" } }
```

```ts
import { type DunePlugin, REQUIRED_CORE_VERSION } from "@dune/plugin-api";

export default {
  name: "my-plugin",
  version: "1.0.0",
  requiresCore: REQUIRED_CORE_VERSION,
  hooks: {},
} satisfies DunePlugin;
```

With a `^` range the constant would come from whichever version gets installed,
not the one the plugin was built against.

Born at 1.0.0 (no release candidate) together with Dune 0.36. See `CHANGELOG.md`
for what it declares.
