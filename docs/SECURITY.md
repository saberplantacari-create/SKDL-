# Seven-layer security model

This is a defense-in-depth plan, not a certification or completed penetration test.

1. **Transport** — Cloudflare HTTPS, HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, and restrictive permissions policy.
2. **Wallet boundary** — request only a public Stellar address from Freighter; never ask for or transmit a seed phrase/private key; transactions require explicit wallet-side confirmation.
3. **Input/output safety** — strict Stellar public-key validation, JSON size limits, parameterized SQL, output encoding, and no dynamic HTML injection.
4. **Abuse prevention** — Cloudflare rate limiting/WAF rules, per-IP throttling, request-size limits, bot controls, and Turnstile for higher-risk flows.
5. **Identity/access** — admin endpoints protected by Cloudflare Access or equivalent MFA; least privilege; never expose report endpoints publicly.
6. **Data/secrets** — D1 stores only opt-in public addresses and consent timestamps; Worker secrets stay in Cloudflare secrets; retention and deletion workflow; no secrets in Git.
7. **Observability/recovery** — structured security events without sensitive payloads, alerting, backups, dependency updates, incident plan, and independent review.

## Data minimization
A Stellar public address is public blockchain data but can still be personal data when linked to a person. Collect only after affirmative consent, explain purpose/retention, provide deletion contact, and comply with applicable privacy law (including GDPR where relevant).
