import { NextResponse } from "next/server";
import { sendToAll } from "@/lib/telegram";

const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const kinds = new Set([
  "Риелтор / агентство недвижимости",
  "Дизайнер / архитектурное бюро",
  "Флиппер / инвестор",
  "Оценщик / ОТК",
  "Строительная бригада / мастер",
  "Другое",
]);

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") || new URL(request.url).host;
  if (origin) {
    let sourceHost = "";
    try { sourceHost = new URL(origin).host; } catch {}
    if (sourceHost !== host) return NextResponse.json({ error: "Недопустимый источник запроса." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") || 0) > 12000) {
    return NextResponse.json({ error: "Заявка слишком большая." }, { status: 413 });
  }
  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 12000) return NextResponse.json({ error: "Заявка слишком большая." }, { status: 413 });
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Некорректная заявка." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Некорректная заявка." }, { status: 400 });
  }
  const input = payload as Record<string, unknown>;
  if (clean(input.website, 200)) return NextResponse.json({ success: true });
  if (input.consent !== true) return NextResponse.json({ error: "Необходимо согласие на обработку данных." }, { status: 400 });
  const name = clean(input.name, 80);
  const number = clean(input.phone, 40).replace(/\D/g, "");
  const phone = /^[78]\d{10}$/.test(number) ? "+7" + number.slice(1) : "";
  const type = clean(input.partnerType, 100);
  if (!name || !phone || !kinds.has(type)) {
    return NextResponse.json({ error: "Проверьте имя, номер телефона и направление." }, { status: 400 });
  }
  const city = clean(input.city, 120);
  const comment = clean(input.comment, 1000);
  const source = input.source && typeof input.source === "object" && !Array.isArray(input.source)
    ? input.source as Record<string, unknown> : {};
  const attribution = ["form", "page", "utm_source", "utm_medium", "utm_campaign"]
    .map(key => [key, clean(source[key], 150)] as const)
    .filter(([, val]) => val)
    .map(([key, val]) => key + ": " + val);
  const message = [
    "🤝 НОВАЯ ПАРТНЁРСКАЯ ЗАЯВКА ROOKI",
    "Имя: " + name,
    "Телефон: " + phone,
    "Направление: " + type,
    "Город / район: " + (city || "Не указано"),
    "О себе: " + (comment || "Не указано"),
    "",
    "Источник: /partners",
    ...attribution
  ].join("\n");
  try {
    const results = await sendToAll(message);
    if (!results.some(Boolean)) return NextResponse.json({ error: "Не удалось доставить заявку. Свяжитесь с нами в Telegram." }, { status: 502 });
    return NextResponse.json({ success: true });
  } catch {
    console.error("[partners] delivery unavailable");
    return NextResponse.json({ error: "Временно не получается отправить заявку. Напишите нам в Telegram." }, { status: 503 });
  }
}
