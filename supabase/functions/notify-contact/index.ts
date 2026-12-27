// Edge Function: notifikasi email untuk pesan kontak baru.
// Dipanggil oleh trigger database `trg_notify_contact` melalui pg_net.
//
// Secrets yang dibutuhkan:
//   RESEND_API_KEY    - API key Resend (https://resend.com, gratis 3.000 email/bulan)
//   NOTIFY_EMAIL_TO   - alamat tujuan notifikasi
//   NOTIFY_EMAIL_FROM - alamat pengirim terverifikasi di Resend
//   WEBHOOK_SECRET    - shared secret, dicocokkan dengan header x-webhook-secret
//
// Bila RESEND_API_KEY belum diisi, fungsi tetap mengembalikan 200 dan mencatat
// status "dilewati" di notification_log, sehingga pesan kontak tidak pernah
// hilang hanya karena notifikasi belum dikonfigurasi.

import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, x-webhook-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const TOPIC_LABELS: Record<string, string> = {
  umum: "Pertanyaan umum",
  kemitraan: "Kemitraan & investasi",
  media: "Media & publikasi",
  karier: "Karier",
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:8px 12px 8px 0;color:#55755f;font-size:13px;vertical-align:top;white-space:nowrap">${label}</td>
    <td style="padding:8px 0;color:#18251f;font-size:14px;vertical-align:top">${escapeHtml(value)}</td>
  </tr>`;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "method_not_allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const expectedSecret = Deno.env.get("WEBHOOK_SECRET");
  const providedSecret = request.headers.get("x-webhook-secret");
  if (expectedSecret && providedSecret !== expectedSecret) {
    return new Response(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let payload: { record?: Record<string, unknown> };
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "invalid_json" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const record = payload.record;
  if (!record || typeof record.id !== "string") {
    return new Response(JSON.stringify({ error: "missing_record" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );

  const name = String(record.name ?? "");
  const email = String(record.email ?? "");
  const organization = record.organization ? String(record.organization) : "";
  const topic = TOPIC_LABELS[String(record.topic ?? "umum")] ?? "Lainnya";
  const subject = String(record.subject ?? "");
  const message = String(record.message ?? "");
  const createdAt = record.created_at
    ? new Date(String(record.created_at)).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })
    : new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });

  const resendKey = Deno.env.get("RESEND_API_KEY");
  const notifyTo = Deno.env.get("NOTIFY_EMAIL_TO");
  const notifyFrom = Deno.env.get("NOTIFY_EMAIL_FROM") ?? "Padi Capital <onboarding@resend.dev>";

  let status: "terkirim" | "dilewati" | "gagal" = "dilewati";
  let detail = "RESEND_API_KEY belum dikonfigurasi.";

  if (resendKey && notifyTo) {
    const html = `
<div style="font-family:Helvetica,Arial,sans-serif;max-width:620px;margin:0 auto;background:#fbfaf6;padding:32px">
  <div style="background:#09251d;padding:24px 28px;border-radius:12px 12px 0 0">
    <p style="margin:0;color:#c5a56a;font-size:11px;letter-spacing:3px;font-weight:bold">PADI CAPITAL GROUP</p>
    <h1 style="margin:8px 0 0;color:#f5f1e8;font-size:22px;font-weight:normal">Pesan kontak baru masuk</h1>
  </div>
  <div style="background:#ffffff;border:1px solid #e8ece7;border-top:none;border-radius:0 0 12px 12px;padding:24px 28px">
    <table style="border-collapse:collapse;width:100%">
      ${row("Nama", name)}
      ${organization ? row("Organisasi", organization) : ""}
      ${row("Email", email)}
      ${row("Topik", topic)}
      ${row("Subjek", subject)}
      ${row("Masuk", createdAt)}
    </table>
    <div style="margin-top:20px;padding-top:20px;border-top:1px solid #e8ece7">
      <p style="margin:0 0 8px;color:#55755f;font-size:13px">Pesan</p>
      <p style="margin:0;color:#18251f;font-size:14px;line-height:1.7;white-space:pre-wrap">${escapeHtml(message)}</p>
    </div>
    <p style="margin:24px 0 0;color:#55755f;font-size:12px;line-height:1.6">
      Balas langsung ke <a href="mailto:${escapeHtml(email)}" style="color:#86692f">${escapeHtml(email)}</a>.
      Pesan ini juga tersimpan di tabel <code>contact_messages</code>.
    </p>
  </div>
</div>`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: notifyFrom,
        to: [notifyTo],
        reply_to: email,
        subject: `[Padi Capital] ${subject}`,
        html,
      }),
    });

    if (response.ok) {
      status = "terkirim";
      detail = `Dikirim ke ${notifyTo}`;
    } else {
      status = "gagal";
      detail = `Resend ${response.status}: ${(await response.text()).slice(0, 400)}`;
    }
  }

  const { error: logError } = await supabase.from("notification_log").insert({
    contact_message_id: record.id,
    channel: "email",
    status,
    detail: detail.slice(0, 500),
  });

  if (logError) {
    console.error("Gagal menulis notification_log:", logError.message);
  }

  return new Response(JSON.stringify({ ok: true, status, detail }), {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
