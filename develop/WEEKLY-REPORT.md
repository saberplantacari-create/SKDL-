# Weekly report operations

- Trigger: Cloudflare Cron, every Monday at 09:00 UTC.
- Source: D1 `wallet_registrations`, only rows with `consent = 1`.
- Output: XLSX workbook with public address, consent timestamp, and registration date.
- Delivery: Resend email attachment to `REPORT_TO`.
- Admin: protect any manual export endpoint with Cloudflare Access.
- Do not collect seed phrases, private keys, passwords, or identity documents.
- Provide a deletion request channel and honor requests promptly.
