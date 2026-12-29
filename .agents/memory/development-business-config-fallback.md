---
name: Development business config fallback
description: Local development fallback when BUSINESS_CONFIG_JSON is malformed.
---

Development can use `.local/tenant-business-config.json` when `BUSINESS_CONFIG_JSON` cannot be parsed. Startup logs a warning, and production refuses the fallback. If `MONGODB_URI` has no database path, the server selects the dedicated `haz_cafe` database in memory; it still rejects the reserved shared `qirox` database.

**Why:** the imported project had a malformed business-config secret even after secure updates, while the user-provided tenant details were already configured locally. The user then provided a cluster URI without a database path and asked the app to create a dedicated database. These choices let development startup progress without reading or exposing secrets or connecting to the shared database.

**How to apply:** keep `.local/tenant-business-config.json` ignored and use it only for non-credential tenant branding. Never use it as a fallback for database URIs or passwords. Ensure the database user can access `haz_cafe`; production still requires valid `BUSINESS_CONFIG_JSON`.
