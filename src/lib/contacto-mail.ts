import { z } from "zod";

import { esc, layout, resend, rows, type AcuerdoEnv } from "./acuerdo-mail";
import { madridTimestamp } from "./acuerdo";
import { LEGAL_OWNER } from "./legal";

/**
 * Contact form on the homepage. Shared by the Cloudflare Worker (worker/index.ts) and the
 * local /api/contacto route. Sends one email to Lucas through Resend, with reply-to set to
 * the visitor, so answering the email answers them. No copy goes to the visitor: an open form
 * that emails any address would be an easy spam relay.
 */

const schema = z.object({
  nombre: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  mensaje: z.string().trim().min(1).max(5000),
  objetivo: z.string().trim().max(120),
  negocio: z.string().trim().max(200),
  privacidad: z.literal(true),
  pagina: z.string().max(500),
  /** Honeypot: real people never fill it. */
  website: z.string().max(200),
});

export type ContactoInput = z.infer<typeof schema>;
export type ContactoResult =
  { ok: true; dryRun?: boolean } | { ok: false; reason: "config" | "send" | "invalid" };

export async function handleContacto(
  input: unknown,
  ctx: { env: AcuerdoEnv; ip: string; agent: string; allowDryRun: boolean },
): Promise<ContactoResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, reason: "invalid" };
  const d = parsed.data;
  if (d.website) return { ok: true };

  const key = ctx.env.RESEND_API_KEY;
  const from = ctx.env.ACUERDO_FROM || "Lucas Domínguez Studio <estudio@lucasdominguezstudio.es>";
  const notify = ctx.env.ACUERDO_NOTIFY || LEGAL_OWNER.inbox;
  const subject = `Nuevo proyecto · ${d.nombre}${d.negocio ? ` · ${d.negocio}` : ""}`;

  if (!key) {
    if (!ctx.allowDryRun) {
      console.error("[contacto] RESEND_API_KEY is not set; email was not sent.");
      return { ok: false, reason: "config" };
    }
    console.info("[contacto] Dry run (no RESEND_API_KEY):", { notify, subject, ip: ctx.ip });
    return { ok: true, dryRun: true };
  }

  const when = madridTimestamp();
  const data: [string, string][] = [
    ["Nombre", d.nombre],
    ["Correo", d.email],
    ["Objetivo", d.objetivo || "—"],
    ["Negocio", d.negocio || "—"],
  ];
  const meta: [string, string][] = [
    ["Privacidad", "Aceptada"],
    ["Fecha (España)", when],
    ["IP", ctx.ip],
    ["Página", d.pagina],
  ];
  const message = esc(d.mensaje).replace(/\n/g, "<br>");
  const html = layout(
    esc(d.nombre),
    "Nuevo mensaje desde la web",
    `<p style="margin:0 0 24px;font:16px/1.6 Arial,sans-serif;color:#1d1d1d;background:#f7f5f2;border-left:3px solid #ff5b14;padding:16px 18px">${message}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px">${rows(data)}</table>
<p style="margin:0 0 4px;font:600 11px/1 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#c2410c">Registro</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows(meta)}</table>
<p style="margin:24px 0 0;font:14px/1.6 Arial,sans-serif;color:#62676e">Responde a este correo para contestar directamente a ${esc(d.nombre)}.</p>`,
  );
  const text = [d.mensaje, "", ...[...data, ...meta].map(([k, v]) => `${k}: ${v}`)].join("\n");

  try {
    await resend(key, { from, to: [notify], reply_to: d.email, subject, html, text });
    return { ok: true };
  } catch (error) {
    console.error("[contacto] Email sending failed:", error);
    return { ok: false, reason: "send" };
  }
}
