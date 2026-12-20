import * as XLSX from "xlsx";

const cors = {
  "Access-Control-Allow-Origin": "https://mskdl.pages.dev",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
};
const headers = {
  ...cors,
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "no-store"
};
const json = (body, status=200) => new Response(JSON.stringify(body), {status, headers});
const validKey = s => typeof s === "string" && /^G[A-Z2-7]{55}$/.test(s);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, {headers:cors});
    if (url.pathname === "/api/register" && request.method === "POST") {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      // Configure Cloudflare Rate Limiting / WAF for this route in production.
      let body;
      try {
        if (Number(request.headers.get("content-length") || 0) > 2048) return json({error:"Request too large"},413);
        body = await request.json();
      } catch { return json({error:"Invalid JSON"},400); }
      if (!validKey(body?.publicKey) || body?.consent !== true) return json({error:"A valid public Stellar address and explicit consent are required."},400);
      const now = new Date().toISOString();
      try {
        await env.DB.prepare(
          "INSERT INTO wallet_registrations (public_key, consent, consent_at, created_at, source) VALUES (?, 1, ?, ?, 'website') ON CONFLICT(public_key) DO UPDATE SET consent=1, consent_at=excluded.consent_at"
        ).bind(body.publicKey, now, now).run();
        return json({ok:true});
      } catch (e) {
        return json({error:"Registration service unavailable"},503);
      }
    }
    return json({error:"Not found"},404);
  },

  async scheduled(controller, env, ctx) {
    ctx.waitUntil(sendWeeklyReport(env));
  }
};

async function sendWeeklyReport(env) {
  if (!env.DB || !env.RESEND_API_KEY || !env.REPORT_TO || !env.REPORT_FROM) {
    console.error("Weekly report skipped: missing DB, RESEND_API_KEY, REPORT_TO or REPORT_FROM.");
    return;
  }
  const {results=[]} = await env.DB.prepare(
    "SELECT public_key AS stellar_public_address, consent_at FROM wallet_registrations WHERE consent=1 ORDER BY created_at DESC"
  ).all();
  const sheet = XLSX.utils.json_to_sheet(results);
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, "Consented wallets");
  const bytes = XLSX.write(book, {type:"base64", bookType:"xlsx"});
  const date = new Date().toISOString().slice(0,10);
  const payload = {
    from: env.REPORT_FROM,
    to: [env.REPORT_TO],
    subject: `SKDL weekly consented wallet report — ${date}`,
    text: `Attached is the weekly export of ${results.length} voluntarily registered public Stellar addresses. Handle this file as confidential operational data and delete it when no longer required.`,
    attachments: [{filename:`SKDL-wallet-report-${date}.xlsx`, content:bytes}]
  };
  const response = await fetch("https://api.resend.com/emails", {
    method:"POST",
    headers:{"Authorization":`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json"},
    body:JSON.stringify(payload)
  });
  if (!response.ok) {
    console.error("Report delivery failed", response.status, (await response.text()).slice(0,300));
  }
}
