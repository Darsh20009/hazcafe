---
name: Development business config fallback
description: Local development fallback when BUSINESS_CONFIG_JSON is malformed.
---

Development can use `.local/tenant-business-config.json` when `BUSINESS_CONFIG_JSON` cannot be parsed. Startup logs a warning, and production refuses the fallback.

**Why:** the imported project had a malformed business-config secret even after secure updates, while the user-provided tenant details were already configured locally. A development-only fallback lets startup progress without reading or exposing the secret.

**How to apply:** keep `.local/tenant-business-config.json` ignored and use it only for non-credential tenant branding. Never use the fallback for database URIs or passwords. Production must receive valid secrets.
