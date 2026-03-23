import { NextResponse } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN ?? "";
const CHAT_ID = process.env.TELEGRAM_CHAT_ID ?? "";

export async function POST(req: Request) {
  try {
    const { mode = "project", name, email, projectType, budget, brief, website, goal, challenges } =
      await req.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (mode === "project" && !brief) {
      return NextResponse.json({ error: "Missing project brief" }, { status: 400 });
    }
    if (mode === "audit" && (!website || !goal || !challenges)) {
      return NextResponse.json({ error: "Missing audit fields" }, { status: 400 });
    }

    if (!BOT_TOKEN || !CHAT_ID) {
      console.error("Telegram credentials not configured");
      return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
    }

    const text =
      mode === "audit"
        ? [
            `🔎 *New free audit request*`,
            ``,
            `*Name:* ${esc(name)}`,
            `*Email:* ${esc(email)}`,
            `*Website:* ${esc(website)}`,
            `*Goal:* ${esc(goal)}`,
            ``,
            `*Challenges:*`,
            esc(challenges),
          ].join("\n")
        : [
            `🔔 *New project request*`,
            ``,
            `*Name:* ${esc(name)}`,
            `*Email:* ${esc(email)}`,
            `*Type:* ${esc(projectType || "Not specified")}`,
            `*Budget:* ${esc(budget || "Not specified")}`,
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
