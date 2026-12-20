# Cloudflare deployment

## Static Pages
1. Create a Git repository and upload the contents of `SKDL-PROJECT`.
2. In Cloudflare Pages, create a project from that repository.
3. Build command: leave empty. Output directory: `/`.
4. Add a custom domain if required and enforce HTTPS.
5. The package already includes `.well-known/stellar.toml`; keep this path in the deployed output. The root `/stellar.toml` copy is provided for convenience.
6. Update the airdrop date only after the campaign is approved. The page currently intentionally displays a placeholder.

## Worker API and D1
1. Install Node.js and Wrangler locally.
2. From `worker/`, run `npm install`.
3. Create D1 database and update `database_id` in `wrangler.toml`.
4. Apply schema: `npx wrangler d1 migrations apply skdl-registry --remote`.
5. Configure secrets: `npx wrangler secret put RESEND_API_KEY`; configure `REPORT_TO` and `REPORT_FROM` as Worker vars/secrets.
6. Deploy with `npx wrangler deploy`.
7. Set a Worker route for `mskdl.pages.dev/api/*` (or configure the Worker API origin in `app.js`) and protect any administrative routes with Cloudflare Access and MFA.
8. Add a Cloudflare rate-limit rule for `/api/register`.

## Weekly XLSX email
The Worker runs on a weekly cron (Monday 09:00 UTC). It creates an Excel workbook containing consented public addresses and emails it to `REPORT_TO` through Resend. Configure a verified sender domain and recipient. Do not email customer lists to unauthorized recipients. Consider a shorter retention period and deletion request workflow.

## Important
The `stellar.toml` advertises an asset only. It does not create, issue, trustline-enable, or verify SKDL. Do not claim conversion or airdrop functionality until implemented and independently tested.
