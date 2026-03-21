import { NextResponse } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN ?? "";
const CHAT_ID = process.env.TELEGRAM_CHAT_ID ?? "";

export async function POST(req: Request) {
  try {
    const { name, email, projectType, budget, brief } = await req.json();

    if (!name || !email || !brief) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!BOT_TOKEN || !CHAT_ID) {
      console.error("Telegram credentials not configured");
      return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
    }

    const text = [
      `🔔 *New project request*`,
      ``,
      `*Name:* ${esc(name)}`,
      `*Email:* ${esc(email)}`,
      `*Type:* ${esc(projectType)}`,
      `*Budget:* ${esc(budget)}`,
      ``,
      `*Brief:*`,
      esc(brief),
    ].join("\n");

    const tgRes = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
          parse_mode: "Markdown",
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

function esc(s: string) {
  return s.replace(/[_*[\]()~`>#+\-=|{}.!]/g, "\\$&");
}
