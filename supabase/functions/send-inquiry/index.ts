import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { sendEmail } from "../_shared/email-templates/send.ts";
import { renderInquiryAdminEmail } from "../_shared/email-templates/notifications.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;
const ADMIN_INBOX = Deno.env.get("ADMIN_NOTIFY_EMAIL") || "seoulonskin.shop@gmail.com";

const CATEGORIES = ["product", "order", "shipping", "return", "payment", "other"];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (b: unknown, s = 200) =>
    new Response(JSON.stringify(b), { status: s, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    // Members only — verify the caller's session
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace("Bearer ", "").trim();
    if (!token) return json({ error: "auth_required" }, 401);

    const authClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      global: { headers: { Authorization: `Bearer ${token}` } },
    });
    const { data: userData } = await authClient.auth.getUser();
    const user = userData?.user;
    if (!user) return json({ error: "auth_required" }, 401);

    const { name, phone, message, language, category, orderId, attachments, parentId } = await req.json();

    const safeAttachments: string[] = Array.isArray(attachments)
      ? attachments.filter((a: unknown) => typeof a === "string" && a.length > 0 && a.length < 2000).slice(0, 5)
      : [];

    const safeName = typeof name === "string" && name.trim() ? name.trim().slice(0, 120) : (user.email || "Customer");
    const email = (user.email || "").trim().toLowerCase();
    if (!email) return json({ error: "invalid_email" }, 400);
    if (!phone || typeof phone !== "string" || phone.replace(/\D/g, "").length < 7 || phone.length > 30) {
      return json({ error: "invalid_phone" }, 400);
    }
    if (!category || typeof category !== "string" || !CATEGORIES.includes(category)) {
      return json({ error: "invalid_category" }, 400);
    }
    const hasText = typeof message === "string" && message.trim().length >= 2;
    if (!hasText && safeAttachments.length === 0) return json({ error: "invalid_message" }, 400);
    if (typeof message === "string" && message.length > 5000) return json({ error: "invalid_message" }, 400);
    const safeMessage = hasText ? (message as string).trim() : "(image)";

    const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Validate the order belongs to this user, and build a short summary
    let validOrderId: string | null = null;
    let orderSummary: string | null = null;
    if (orderId && typeof orderId === "string") {
      const { data: order } = await admin
        .from("orders")
        .select("id, user_id, order_items(product_name, quantity)")
        .eq("id", orderId)
        .maybeSingle();
      if (order && order.user_id === user.id) {
        validOrderId = order.id;
        const items = (order as any).order_items || [];
        orderSummary = items.map((i: any) => `${i.product_name} x${i.quantity}`).join(", ").slice(0, 300) || null;
      }
    }

    // A follow-up joins the customer's own conversation (the first message is the root).
    let rootId: string | null = null;
    if (parentId && typeof parentId === "string") {
      const { data: parent } = await admin
        .from("inquiries")
        .select("id, user_id, parent_id")
        .eq("id", parentId)
        .maybeSingle();
      if (parent && parent.user_id === user.id) rootId = (parent as any).parent_id || parent.id;
    }

    const row: Record<string, unknown> = {
      user_id: user.id,
      name: safeName,
      email,
      phone: phone.trim(),
      category,
      order_id: validOrderId,
      message: safeMessage,
      attachments: safeAttachments,
      language: typeof language === "string" ? language : "en",
      status: "pending",
    };
    if (rootId) row.parent_id = rootId;
    const cols = "id, created_at, message, category, order_id, attachments, admin_reply";
    let { data: inserted, error } = await admin.from("inquiries").insert(row).select(cols).single();
    // Before migration 20261221010000 there is no parent_id column: save it as its own inquiry.
    if (error && rootId && /parent_id/.test(error.message || "")) {
      delete row.parent_id;
      ({ data: inserted, error } = await admin.from("inquiries").insert(row).select(cols).single());
    }
    if (error) {
      console.error("[send-inquiry] db insert failed:", error.message);
      return json({ error: "save_failed" }, 500);
    }

    // Notify the shop owner — fire and forget so the customer is not kept waiting
    const rendered = renderInquiryAdminEmail({
      name: safeName,
      email,
      phone: phone.trim(),
      category,
      orderId: validOrderId,
      orderSummary,
      message: safeMessage + (safeAttachments.length ? `\n\n[첨부 이미지 ${safeAttachments.length}장]\n${safeAttachments.join("\n")}` : ""),
      language: typeof language === "string" ? language : "en",
    });
    // Record whether the notice went out so 문의 관리 can show it (ignored before the migration).
    const emailTask = sendEmail({ to: ADMIN_INBOX, subject: rendered.subject, html: rendered.html, tag: "inquiry-admin", replyTo: email })
      .then((r) => admin.from("inquiries").update({ notify_status: r.ok ? "sent" : "failed", notify_error: r.ok ? null : (r.error || "unknown").slice(0, 500) }).eq("id", (inserted as any).id))
      .then(() => {}, () => {});
    try {
      // @ts-ignore EdgeRuntime is available in Deno Deploy
      EdgeRuntime.waitUntil(emailTask);
    } catch {
      void emailTask;
    }

    return json({ success: true, inquiry: { ...(inserted as any), parent_id: rootId } });
  } catch (e: any) {
    console.error("[send-inquiry] uncaught", e);
    return json({ error: e?.message || "unknown" }, 500);
  }
});
