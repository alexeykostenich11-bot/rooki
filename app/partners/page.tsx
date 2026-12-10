import type { Metadata } from "next";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { PartnerForm } from "../components/PartnerForm";

export const metadata: Metadata = {
  title: "Партнёрство и работа с ROOKI",
  description: "ROOKI приглашает к сотрудничеству риелторов, дизайнеров, флипперов, специалистов ОТК, мастеров и строительные бригады Москвы и МО.",
  robots: { index: false, follow: false },
};

const categories = [
  { icon: "01", name: "Риелторам", detail: "Помогаем вашим клиентам разобраться с ремонтом после покупки квартиры." },
  { icon: "02", name: "Дизайнерам", detail: "Реализуем проекты и согласуем технические решения на объекте." },
  { icon: "03", name: "Флипперам", detail: "Обсуждаем ремонт объектов под подготовку к продаже или аренде." },
  { icon: "04", name: "Оценщикам и ОТК", detail: "Обмениваемся профильными запросами и контактами по согласованию сторон." },
  { icon: "05", name: "Мастерам и бригадам", detail: "Знакомимся с исполнителями и обсуждаем совместную работу на объектах." },
];

export default function PartnersPage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <section className="bg-neutral-950 text-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:px-8 md:py-28">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">ROOKI · Москва и Московская область</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-7xl">
              Сильные проекты начинаются <span className="text-neutral-400">с правильных партнёров.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg">
              Мы организуем ремонт квартир и лично контролируем работу на объектах.
              Знакомимся с риелторами, дизайнерами, специалистами и командами, с которыми можно делать качественные проекты.
            </p>
            <a href="#join" className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200">
              Стать частью команды <span aria-hidden="true" className="ml-3">↗</span>
            </a>
          </div>
        </section>

        <section className="section-padding">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
            <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">Наш подход</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Не просто передаём объект прорабу.</h2>
              </div>
              <p className="text-base leading-8 text-neutral-600">
                Мы остаёмся на связи с заказчиком, выезжаем на объекты, контролируем качество
                и принимаем этапы работы. Не ставим ремонты на поток — важно, чтобы
                партнёр мог уверенно рекомендовать нас своим клиентам. Формат и условия
                сотрудничества обсуждаем индивидуально.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-neutral-50 section-padding">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">Кому будем полезны</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Строим круг надёжных партнёров.</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {categories.map((item) => (
                <div key={item.icon} className="rounded-3xl border border-neutral-200 bg-white p-7">
                  <div className="text-xs tracking-widest text-neutral-400">{item.icon} /</div>
                  <h3 className="mt-6 text-xl font-semibold">{item.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{item.detail}</p>
                </div>
              ))}
              <div className="flex flex-col justify-between rounded-3xl bg-neutral-900 p-7 text-white">
                <h3 className="text-xl font-semibold">Другой профиль?</h3>
                <p className="mt-4 text-sm leading-7 text-neutral-300">
                  Если ваша работа связана с недвижимостью, ремонтом или строительством, всё равно знакомимся.
                </p>
                <a className="mt-5 text-sm font-medium underline underline-offset-4" href="#join">Предложить сотрудничество</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">Как начнём</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Знакомство без сложных условий.</h2>
              <ol className="mt-9 space-y-7">
                <li className="flex gap-4"><span className="text-neutral-400">01</span><span className="text-sm leading-7 text-neutral-700">Оставляете контакты и направление деятельности.</span></li>
                <li className="flex gap-4"><span className="text-neutral-400">02</span><span className="text-sm leading-7 text-neutral-700">Созваниваемся, узнаём о ваших задачах и опыте.</span></li>
                <li className="flex gap-4"><span className="text-neutral-400">03</span><span className="text-sm leading-7 text-neutral-700">Согласуем удобный формат сотрудничества и связи.</span></li>
              </ol>
            </div>
            <div id="join" className="scroll-mt-24">
              <PartnerForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
