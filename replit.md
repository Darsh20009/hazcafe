# Running the app on Replit

This project uses a Vite/React frontend and an Express/TypeScript server. The
development server serves the web app and API together on port 5000.

## Start

```sh
npm ci
npm run dev
```

The Replit workflow is named **Start application** and runs `npm run dev`.

## Required secrets

Set these in Replit Secrets before starting the workflow:

- `MONGODB_URI`: MongoDB connection URI for this tenant's own database.
- `SESSION_SECRET`: at least 32 characters.
- `BOOTSTRAP_ADMIN_PASSWORD`: at least 16 characters.
- `TENANT_ID`: tenant identifier.
- `PROJECT_PLAN_TIER`: `lite`, `pro`, or `infinity`.
- `BUSINESS_CONFIG_JSON`: valid JSON containing `businessName`,
  `commercialRegNumber`, and `primaryColor` as a six-digit hex color.

Example shape for `BUSINESS_CONFIG_JSON`:

```json
{
  "businessName": "Your business name",
  "commercialRegNumber": "Your registration number",
  "primaryColor": "#24433e"
}
```

Use real business details in the secret; do not use the example placeholders.
