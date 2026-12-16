"use client";

import { FormEvent, useRef, useState } from "react";
import { goal, leadSource } from "@/lib/analytics";
import { LeadFields } from "./LeadFields";

const kinds = [
  "Риелтор / агентство недвижимости",
  "Дизайнер / архитектурное бюро",
  "Флиппер / инвестор",
  "Оценщик / ОТК",
  "Строительная бригада / мастер",
  "Другое",
] as const;

const input = "mt-2 min-h-12 w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-950 outline-offset-2 focus:border-neutral-500 focus:bg-white";

export function PartnerForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const busy = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const form = event.currentTarget;
    const data = new FormData(form);
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          partnerType: data.get("partnerType"),
          city: data.get("city"),
          comment: data.get("comment"),
          website: data.get("website"),
          consent: data.get("consent") === "on",
          source: leadSource("partners"),
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.error || "Не удалось отправить заявку.");
      setStatus("done");
      form.reset();
      goal("lead_success", { form: "partners" });
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error && e.name !== "TimeoutError" && e.name !== "TypeError" ? e.message : "Не удалось подтвердить доставку заявки. Попробуйте позже.");
      goal("lead_error", { form: "partners" });
    } finally { busy.current = false; }
  }

  return (
    <form onSubmit={submit} aria-busy={status === "sending"} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.12)] sm:p-8">
      {status === "done" ? (
        <div role="status" className="py-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-2xl text-green-700">✓</div>
          <h3 className="text-2xl font-semibold">Заявка отправлена команде</h3>
          <p className="mt-4 text-sm leading-7 text-neutral-600">Спасибо за интерес к сотрудничеству! Свяжемся с вами, чтобы познакомиться и обсудить формат работы.</p>
        </div>
      ) : (
        <>
          <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">Партнёрская анкета</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">Стать частью команды</h3>
          <p className="mt-3 text-sm leading-6 text-neutral-600">Оставьте контакты и пару слов о себе. Мы свяжемся с вами и обсудим сотрудничество.</p>
          <div className="mt-7 space-y-4">
            <label className="block text-sm font-medium text-neutral-700">
              Ваше имя *
              <input className={input} name="name" autoComplete="name" required maxLength={80} placeholder="Как к вам обращаться" />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Телефон *
              <input className={input} name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} placeholder="+7 (___) ___-__-__" />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Направление *
              <select className={input} name="partnerType" required defaultValue="">
                <option value="" disabled>Выберите направление</option>
                {kinds.map(kind => <option key={kind} value={kind}>{kind}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Город или район <span className="font-normal text-neutral-400">· необязательно</span>
              <input className={input} name="city" maxLength={120} placeholder="Москва, область или другой город" />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              О себе и предложении <span className="font-normal text-neutral-400">· необязательно</span>
              <textarea name="comment" rows={4} maxLength={1000} className="mt-2 w-full resize-y rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-base outline-offset-2 focus:border-neutral-500 focus:bg-white" placeholder="Чем занимаетесь, как можем сотрудничать, ссылка на портфолио" />
            </label>
            <LeadFields />
          </div>
          <button type="submit" disabled={status === "sending"} className="mt-6 min-h-12 w-full rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60">
            {status === "sending" ? "Отправляем…" : "Стать частью команды"}
          </button>
          {status === "error" && (
            <p className="mt-4 text-sm leading-6 text-red-700" role="alert">{error} <a className="underline" href="https://t.me/rooki_remont" target="_blank" rel="noopener noreferrer">Написать нам в Telegram</a></p>
          )}
          <p className="mt-4 text-center text-xs leading-5 text-neutral-400">Без автоматической регистрации. Сначала лично познакомимся.</p>
        </>
      )}
    </form>
  );
}
