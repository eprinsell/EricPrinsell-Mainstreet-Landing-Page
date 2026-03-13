# MainStreet R&D Tax Credit Landing Page — Agent Documentation

This document describes how the project is built so a Replit agent can understand and integrate it into another website.

---

## Project Overview

A public-facing lead generation landing page for MainStreet's R&D Tax Credit service. Visitors complete a multi-step eligibility survey, which:

1. Saves the lead to a PostgreSQL database
2. Emails all answers to `eric.prinsell@bench.co` via Gmail
3. Sends a confirmation email to the prospect with a calendar booking link
4. Shows a success screen with a document upload area and employee census download

No authentication is required. The page is fully public.

---

## Monorepo Structure

```
artifacts/
  landing-page/       # React + Vite frontend (the public landing page)
  api-server/         # Express 5 backend (API + email + storage)
  mockup-sandbox/     # Design sandbox (ignore for integration)

lib/
  api-spec/           # OpenAPI 3.1 spec (source of truth for all API contracts)
  api-client-react/   # Auto-generated React Query hooks (from OpenAPI spec)
  api-zod/            # Auto-generated Zod schemas (from OpenAPI spec)
  db/                 # Drizzle ORM schema + PostgreSQL connection

scripts/              # One-off utility scripts
```

**Package manager:** pnpm workspaces  
**Node version:** 24  
**TypeScript:** 5.9 (composite project references throughout)

---

## Frontend — `artifacts/landing-page`

**Stack:** React 18, Vite 7, Tailwind CSS, Framer Motion, react-hook-form, Zod, Wouter (routing)

### Key Files

| File | Purpose |
|------|---------|
| `src/pages/Landing.tsx` | Main landing page component (hero, features, CTA, footer) |
| `src/components/LeadFormModal.tsx` | Multi-step survey modal — the core of the product |
| `src/index.css` | Global CSS variables (cream background, brand gradient) |
| `src/App.tsx` | Wouter router — mounts Landing at `/`, OldLanding at `/old-preview` |
| `public/m-logo.png` | The M logo (replaces old mainstreet-logo.jpeg) |
| `public/employee-census.xlsx` | Employee census template (download on success screen) |

### Design System

```css
/* Background: warm cream */
--background: hsl(38, 25%, 95%);
--foreground: hsl(222, 47%, 11%); /* dark navy */
--primary: hsl(152, 52%, 47%);    /* teal green */

/* Brand gradient (used on CTAs and "You're Owed" text) */
background: linear-gradient(135deg, #3DB87A, #2563EB);
```

- CTA section and footer are explicitly dark `bg-[#0A0D1A]`
- The M logo uses `mix-blend-mode: multiply` to eliminate its white background on the cream nav

### Survey Modal (`LeadFormModal.tsx`)

The modal is a 6-state machine: `step` goes from `0` (intro) → `1` (contact info) → `2` (industry) → `3` (R&D questions) → `4` (final R&D questions) → `5` (success screen).

**Critical bug fix applied:** The footer navigation (Back / Next / Submit) is rendered **outside** the `<form>` tag to prevent accidental form submission when selecting choice buttons. The Submit button calls `handleSubmit(onSubmit)()` directly via `onClick` rather than using `type="submit"`.

```
Step 0: Intro splash
Step 1: Company name, email, phone
Step 2: Industry selection (8 options grid)
Step 3: R&D Activity Check (2 yes/no questions)
Step 4: Technical uncertainty + profitability (2 yes/no questions)
Step 5: Success screen (calendar link, census download, document upload)
```

**Form fields (react-hook-form + Zod):**
- `companyName` — required string
- `email` — required valid email
- `phone` — optional
- `industry` — enum of 8 options
- `industryOther` — free text (shown when industry === "Other")
- `developingNewProduct` — "Yes" | "No" | "Unsure"
- `hasUsTechnicalWorkers` — "Yes" | "No" | "Maybe"
- `technicalUncertainty` — "Yes" | "No" | "Maybe"
- `isProfitableOrEarlyStage` — "Yes" | "No" | "Not Sure"

**Submission:** Uses the auto-generated React Query hook `useSubmitLead()` from `@workspace/api-client-react`. This calls `POST /api/leads`.

**Success screen features:**
- Calendar button linking to `https://calendar.app.google/Xa6UQKg7G6wQR2Wr9`
- Employee census template download (`/employee-census.xlsx`)
- `DocumentUploader` component — fetches a presigned GCS URL from `/api/storage/uploads/request-url`, then PUTs the file directly to Google Cloud Storage

### Routing

Wouter is used with `base={import.meta.env.BASE_URL}` so routes are prefix-aware (required for Replit's path-based proxy). There is a `/old-preview` route that renders an older version of the page for comparison.

### Vite Config

The dev server binds to `0.0.0.0` and allows all hosts (`server.allowedHosts: true`) so the Replit proxy iframe can reach it. The port comes from `process.env.PORT`.

---

## Backend — `artifacts/api-server`

**Stack:** Express 5, TypeScript, tsx (dev), esbuild (production bundle)

### Entry Points

```
src/index.ts   — reads PORT, starts Express
src/app.ts     — mounts CORS, JSON parsing, routes at /api
src/routes/
  index.ts     — registers sub-routers
  leads.ts     — POST /leads
  storage.ts   — POST /storage/uploads/request-url, GET /storage/public-objects/:filePath
  health.ts    — GET /healthz
src/lib/
  gmail.ts     — Gmail integration helpers
```

### `POST /api/leads`

1. Validates request body against `SubmitLeadBody` Zod schema (from `@workspace/api-zod`)
2. Inserts a row into the `leads` PostgreSQL table via Drizzle ORM
3. Fires two emails concurrently (non-blocking — email failure does not fail the HTTP response):
   - `sendLeadNotificationEmail()` → to `eric.prinsell@bench.co`
   - `sendProspectConfirmationEmail()` → to the prospect's email address
4. Returns `{ id, message }` with HTTP 201

### Gmail Integration (`src/lib/gmail.ts`)

Uses Replit's managed Gmail connector. The connector is accessed via `listConnections('google-mail')` in the code execution sandbox. The integration is already installed — do **not** reinstall it.

**`sendLeadNotificationEmail(lead)`** sends an HTML email to `eric.prinsell@bench.co` with all survey answers formatted in a table.

**`sendProspectConfirmationEmail(lead)`** sends an HTML confirmation to the prospect with:
- A summary of their answers
- A call to action to book a discovery call (calendar link: `https://calendar.app.google/Xa6UQKg7G6wQR2Wr9`)

### Object Storage (`src/routes/storage.ts`)

Uses Replit Object Storage (Google Cloud Storage under the hood). Configured via env vars:
- `DEFAULT_OBJECT_STORAGE_BUCKET_ID` — bucket ID
- `PRIVATE_OBJECT_DIR` — prefix for private uploads
- `PUBLIC_OBJECT_SEARCH_PATHS` — comma-separated prefixes for public assets

**Upload flow:**
1. Client sends `POST /api/storage/uploads/request-url` with `{ name, size, contentType }`
2. Server generates a presigned GCS PUT URL and returns `{ uploadURL, objectPath }`
3. Client PUTs the file directly to GCS at the presigned URL — no file passes through the Express server

---

## Database — `lib/db`

**Stack:** Drizzle ORM + `pg` pool, PostgreSQL

### `leads` Table (`lib/db/src/schema/leads.ts`)

```typescript
pgTable("leads", {
  id:                      serial("id").primaryKey(),
  companyName:             text("company_name").notNull(),
  email:                   text("email").notNull(),
  phone:                   text("phone"),
  industry:                text("industry"),
  industryOther:           text("industry_other"),
  developingNewProduct:    text("developing_new_product"),
  hasUsTechnicalWorkers:   text("has_us_technical_workers"),
  technicalUncertainty:    text("technical_uncertainty"),
  isProfitableOrEarlyStage: text("is_profitable_or_early_stage"),
  createdAt:               timestamp("created_at").defaultNow().notNull(),
})
```

All answer columns are plain `text` (storing the string label like "Yes", "No", "Unsure").

**In development:** sync schema with `pnpm --filter @workspace/db run push`  
**In production:** Replit handles migrations automatically on deploy

### Connection

The `DATABASE_URL` environment variable is automatically provided by Replit. The db instance is a singleton exported from `lib/db/src/index.ts`.

---

## OpenAPI Spec & Codegen — `lib/api-spec`

`lib/api-spec/openapi.yaml` is the **single source of truth** for all API contracts.

When the spec changes, regenerate client code:
```bash
pnpm --filter @workspace/api-spec run codegen
```

This writes to:
- `lib/api-client-react/src/generated/` — React Query hooks (`useSubmitLead`, etc.)
- `lib/api-zod/src/generated/` — Zod schemas (`SubmitLeadBody`, etc.)

Do **not** edit generated files directly.

---

## Environment Variables / Secrets

| Variable | Source | Purpose |
|----------|--------|---------|
| `DATABASE_URL` | Auto-provided by Replit | PostgreSQL connection string |
| `DEFAULT_OBJECT_STORAGE_BUCKET_ID` | Replit secret | GCS bucket for file uploads |
| `PRIVATE_OBJECT_DIR` | Replit secret | Prefix for private uploaded files |
| `PUBLIC_OBJECT_SEARCH_PATHS` | Replit secret | Prefixes for public assets |
| Gmail connector | Replit integration (`google-mail==1.0.0`) | Sending emails via Gmail API |

---

## Integrating the Survey Form into Another Website

To embed the R&D eligibility survey in a different site:

### Option A — Reuse the API, embed the modal component

1. Copy `artifacts/landing-page/src/components/LeadFormModal.tsx` into the target project
2. Install dependencies: `react-hook-form`, `@hookform/resolvers`, `zod`, `framer-motion`, `lucide-react`
3. Point the API call at the shared `api-server`. The endpoint is `POST /api/leads`. If the target app shares this monorepo, add `@workspace/api-client-react` as a dependency and use `useSubmitLead()`.
4. The `DocumentUploader` component inside the modal calls `/api/storage/uploads/request-url` — ensure the target site can reach the same API server.

### Option B — Reuse the entire landing page artifact

1. The landing page is a standalone `react-vite` artifact
2. Register it at a new `previewPath` (e.g., `/rd-survey/`) using `createArtifact`
3. Update `vite.config.ts` `base` and `server.proxy` to match the new path
4. The API server is shared — no changes needed to the backend

### Option C — Embed as an iframe

The deployed landing page URL can be embedded in an `<iframe>` on any site. The form submits to the same backend and emails fire as normal.

---

## Dev Workflow

```bash
# Start everything
pnpm --filter @workspace/landing-page run dev    # port from $PORT
pnpm --filter @workspace/api-server run dev      # port 8080

# Push DB schema changes
pnpm --filter @workspace/db run push

# Regenerate API client after OpenAPI changes
pnpm --filter @workspace/api-spec run codegen

# Full typecheck
pnpm run typecheck
```

---

## Key Design Decisions

- **Footer nav outside `<form>`** — Prevents iOS/mobile browsers from accidentally triggering `type="submit"` when ChoiceButtons are tapped. The submit button calls `handleSubmit(onSubmit)()` imperatively.
- **Emails are non-blocking** — `Promise.all([...]).catch(...)` fires both emails without awaiting them. If email sending fails, the lead is still saved and the user sees a success response.
- **Logo blend mode** — `mix-blend-mode: multiply` on the M logo PNG removes its white background without needing a transparent PNG.
- **OpenAPI-first** — All API contracts are defined in `openapi.yaml` before writing either frontend or backend code. Codegen keeps both sides in sync.
- **Drizzle ORM** — Schema is the source of truth; `drizzle-zod` auto-generates insert schemas, reducing duplication.
