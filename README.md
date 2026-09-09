# RouteCore GPS Management

## Start locally

1. Add your Supabase URL and publishable key to the single `.env` file.
2. Run `npm install`.
3. Run `npm run dev`.

The app uses Supabase Auth for email/password sign-in. Create a user in Supabase Authentication before logging in.

## Enable customers and transportation companies

Open the Supabase SQL Editor, paste the full contents of `supabase/migrations/202609050001_initial_gps_management.sql`, and run it once. It creates the customer and transportation-company tables, their relationship, indexes, timestamps, and authenticated-user create/read/update/delete policies.

## Transportation-company payments and internal discounts

Run `supabase/migrations/202609080001_company_payments_and_discounts.sql` in the project's Supabase SQL Editor after the existing migrations. The frontend requires this migration before saving contracts with the new accounting fields. It has been tested against an isolated PostgreSQL runtime; applying it to the hosted database requires SQL Editor access.

In Contracts, select the transportation company and choose **Transportation company pays** under **Payment and discount**. Enter a discount in AFN and any amount received now (zero for unpaid). The document still shows the original full contract amount. Finance shows the company balance below the branch/technician balances, with expandable contracts and payment history. Record subsequent receipts there; the system applies them to the oldest unpaid contracts and updates Paid / Partial paid / Unpaid automatically.

Company contracts are excluded from branch debts. Discounts reduce the amount owed, never cash received. Editing a contract preserves its receipts and retires the earlier version from financial totals; renewal creates a separate new balance. Once receipts exist, the payment owner cannot change during editing. Existing records retain their previous accounting responsibility until explicitly edited.

Regression checks: `npm run test:finance` (ledger arithmetic, company transaction migration, and unchanged document output).

## Contract numbering and list display update

Run `supabase/migrations/202609080002_contract_numbering.sql` in Supabase SQL Editor. New records receive a new sequential contract number even when older imported numbers exceed the previous sequence. The frontend no longer submits a manually copied contract number. Existing documents and records are preserved.

Finance now displays each contract underneath its branch/technician group, including paid records when the checkbox is selected. Recent accounting controls use the selected English, Dari, or Pashto language. The document's total-amount cell has extra padding and separate lines for words and numbers; discount and payment-status fields are still excluded from the document.

## Staff Excel tools and availability

Technicians and Employees each provide Export Excel, Download template, and Import Excel. Imports add new records after validation and preview; they do not overwrite existing staff. Duplicate NIDs are rejected. Use text cells for phone numbers and NIDs to retain leading zeros. Photos and document attachments remain managed in the staff form.

Contract technician availability also respects the employee record with the same Tazkira/NID. Inactive entries are dimmed and disabled; suspended entries are hidden. Both technician and matching employee must be active to assign a new contract. Existing contract documents retain their recorded names.

Run `supabase/migrations/202609080006_staff_status.sql` to enable the suspended technician status and enforce availability at the database boundary. Run `npm run test:staff` for import/export and availability checks.
