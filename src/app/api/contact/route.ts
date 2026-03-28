import { NextResponse } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN ?? "";
const CHAT_ID = process.env.TELEGRAM_CHAT_ID ?? "";

function h(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      mode = "project",
      name,
      email,
      contactMethod,
      whatsapp,
      telegram,
      projectType,
      budget,
      brief,
      website,
      problem,
    } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (mode === "project" && !brief) {
      return NextResponse.json({ error: "Missing project brief" }, { status: 400 });
    }
    if (mode === "audit" && !website) {
      return NextResponse.json({ error: "Missing website URL" }, { status: 400 });
    }

    if (!BOT_TOKEN || !CHAT_ID) {
      console.error("Telegram credentials not configured");
      return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
    }

    const contactLine = buildContactLine(contactMethod, whatsapp, telegram);

    const text =
      mode === "audit"
        ? [
            `🔎 <b>New free audit request</b>`,
            ``,
            `<b>Name:</b> ${h(name)}`,
            `<b>Email:</b> ${h(email)}`,
            contactLine,
            `<b>Website:</b> ${h(website)}`,
            `<b>Problem:</b> ${h(problem || "Not specified")}`,
          ]
            .filter(Boolean)
            .join("\n")
        : [
            `🔔 <b>New project request</b>`,
            ``,
            `<b>Name:</b> ${h(name)}`,
            `<b>Email:</b> ${h(email)}`,
            contactLine,
            `<b>Type:</b> ${h(projectType || "Not specified")}`,
            `<b>Budget:</b> ${h(budget || "Not specified")}`,
            ``,
            `<b>Brief:</b>`,
            h(brief),
          ]
            .filter(Boolean)
            .join("\n");

    const tgRes = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
          parse_mode: "HTML",
        }),
      }
    );

    if (!tgRes.ok) {
      const err = await tgRes.text();
      console.error("Telegram API error:", err);
      return NextResponse.json({ error: "Failed to send" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

function buildContactLine(
  method?: string,
  whatsapp?: string,
  telegram?: string
): string {
  if (method === "whatsapp" && whatsapp) {
    return `<b>Preferred contact:</b> WhatsApp ${h(whatsapp)}`;
  }
  if (method === "telegram" && telegram) {
    return `<b>Preferred contact:</b> Telegram ${h(telegram)}`;
  }
  return "";
}
