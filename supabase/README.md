# CIVORA Supabase Database

This project keeps database definitions and client queries organized into two clear folders:

- **`supabase/`** (root): PostgreSQL schema, RLS policies, and reference documentation.
  - `schema.sql`: Table definitions for `civic_reports`, `management_updates`, and `contact_messages`.
- **`src/supabase/`**: Application database layer imported by React components and context.
  - `client.ts`: Initializes the typed `supabase` client from `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local`.
  - `types.ts`: Database row interfaces and UI model mappers.
  - `reportsDb.ts`: Queries and mutations for `civic_reports` and `management_updates`.
  - `contactDb.ts`: Insert helper for `contact_messages`.
  - `index.ts`: Single entry point exporting the client, types, and database helpers.

## Environment Setup

Keep credentials in `.env.local` at the repository root (ignored by git):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```
