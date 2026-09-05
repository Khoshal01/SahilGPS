# RouteCore GPS Management

## Start locally

1. Add your Supabase URL and publishable key to the single `.env` file.
2. Run `npm install`.
3. Run `npm run dev`.

The app uses Supabase Auth for email/password sign-in. Create a user in Supabase Authentication before logging in.

## Enable customers and transportation companies

Open the Supabase SQL Editor, paste the full contents of `supabase/migrations/202609050001_initial_gps_management.sql`, and run it once. It creates the customer and transportation-company tables, their relationship, indexes, timestamps, and authenticated-user create/read/update/delete policies.
