# External API

All requests use a generated API key in the header:

`Authorization: Bearer qrx_live_...`

Create or revoke keys from the system's Ecosystem/API Keys page. Grant only the read scopes required by the integration. These endpoints are read-only.

## Read endpoints

| Method | Endpoint | Scope | Notes |
| --- | --- | --- | --- |
| GET | `/api/v1/menu` | `menu:read` | Catalog items |
| GET | `/api/v1/orders?limit=50&status=paid&since=2026-01-01` | `orders:read` | Orders with customer/order details |
| GET | `/api/v1/customers?limit=50&phone=...` | `customers:read` | Password and wallet PIN fields are excluded |
| GET | `/api/v1/inventory?limit=50` | `inventory:read` | Stock records |
| GET | `/api/v1/invoices?page=1&limit=50&from=2026-01-01&to=2026-12-31&status=accepted` | `invoices:read` | Tax invoices; XML, QR payload, hashes, and ZATCA response text are excluded |
| GET | `/api/v1/subscription` | `subscription:read` | System plan entitlement only; QIROX project expiry is available from the platform integration API |

List responses use `{ data, count }`; invoices additionally return `page` and `limit`. The maximum page size is 200. Invoice filtering is scoped to branches assigned to the API key's tenant.

## Project subscription

The QIROX project subscription is read separately from the generated system's plan entitlement:

`GET /api/v1/projects/:projectId/subscription`

Use a QIROX Project Integration API key in the Bearer header. It returns `planTier`, `planSegment`, `period`, `startedAt`, `expiresAt`, and `status`. It does not expose payment information or credentials.

Discovery for the generated system's own endpoints: `GET /api/v1`.
