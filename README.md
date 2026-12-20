# SKDL Stellar project starter

This package is a **deployable website and integration starter**, not proof of token issuance, an audit, or an operational exchange.

## Supplied issuer address
`GDQTDA3MSTPJYG5CJQ5SW6DNPFKXTFNF4JS5HXJMGT2JS5BOY5GMSKDL`

## Important before going live
1. Confirm this is the correct Stellar account and that the project controls its signing keys offline.
2. Confirm SKDL is actually issued on Stellar. A Stellar asset is identified by the exact pair `asset code + issuer`.
3. Configure the campaign date, project contact details, token supply/utility disclosures, and legal terms.
4. Review the security checklist in `docs/SECURITY.md`.
5. Deploy the static site to Cloudflare Pages and the API Worker separately.
6. Copy `stellar.toml` to `.well-known/stellar.toml` and update/remove all placeholder endpoints.
7. Do not upload a seed phrase, secret key, keystore, or recovery phrase to this site or repository.

## Contents
- `index.html`, `styles.css`, `app.js`: responsive landing page and public-key-only Freighter connection.
- `assets/SKDL-LOGO.png`: lightweight project logo.
- `stellar.toml`: metadata template; not proof of verification.
- `worker/`: opt-in wallet registration API and weekly Excel report Worker starter.
- `cloudflare/`: Pages/Worker deployment configuration examples.
- `develop/`: weekly report and operational notes.
- `docs/`: deployment and security instructions.

## Current functionality and limits
- Wallet connect requests a public address only; no signing or token transfer is performed.
- Twelve market assets are informational labels, not live price feeds or exchange routes.
- No airdrop claim or swap contract is included. Configure a verified schedule and audited transaction flow before claims.
- The weekly report contains only voluntarily submitted public addresses with recorded consent. Configure an administrator recipient and email provider secret before scheduled delivery.


## Current issuer address
`GDQTDA3MSTPJYG5CJQ5SW6DNPFKXTFNF4JS5HXJMGT2JS5BOY5GMSKDL`

The central rotating SKDL coin links to the public Stellar Expert account page for this address. This is a public explorer link, not a wallet signing action.
