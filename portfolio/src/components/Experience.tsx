import { FadeIn } from "./FadeIn";

interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  description: string;
  current?: boolean;
}

const entries: TimelineEntry[] = [
  {
    period: "Devam Ediyor (2. Sınıf)",
    title: "Bilgisayar Mühendisliği Lisans",
    organization: "Kocaeli Üniversitesi",
    description:
      "Core computer science prensipleri, AI/ML algoritmaları ve scalable software architecture üzerine odaklanıyorum.",
    current: true,
  },
  {
    period: "2024 — Günümüz",
    title: "Bağımsız YZ Araştırması & Geliştirme",
    organization: "Bireysel",
    description:
      "Denetimli öğrenme, doğal dil işleme ve keşifsel veri analizi alanlarında uygulamalı makine öğrenmesi araştırması yürütüyorum. Yeniden üretilebilir iş akışları, temiz kod ve belgelemeye önem veriyorum.",
    current: true,
  },
  {
    period: "Kısa Vadeli Hedef",
    title: "Makine Öğrenmesi Mühendisi Stajı",
    organization: "Aranıyor",
    description:
      "Üretime hazır ML sistemlerine katkıda bulunabileceğim, deneyimli mühendislerle çalışabileceğim ve ölçeklenebilir model dağıtımı ile veri hatları konusundaki uzmanlığımı derinleştirebileceğim bir staj veya junior pozisyon arıyorum.",
  },
  {
    period: "Uzun Vadeli Vizyon",
    title: "Kıdemli YZ / ML Mühendisi",
    organization: "Gelecek",
    description:
      "Problem tanımından veri toplama, model geliştirme, değerlendirme ve ölçekli dağıtıma kadar makine öğrenmesi ürünlerinin tüm yaşam döngüsüne sahip olabilen tam donanımlı bir yapay zeka mühendisi olmayı hedefliyorum.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-600">
            Geçmiş
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Eğitim &amp; Hedefler
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Nereden geldiğim ve nereye gittiğim — yazılım ve yapay zeka
            mühendisliğinde net ve odaklı bir yol haritası.
          </p>
        </FadeIn>

        <div className="mt-14">
          <div className="relative">
            <div className="absolute left-0 top-2 bottom-2 w-px bg-zinc-800 sm:left-[7.5rem]" />

            <div className="flex flex-col gap-0">
              {entries.map((entry, i) => (
                <FadeIn key={entry.title} delay={i * 0.08}>
                  <div className="relative flex flex-col gap-2 pb-12 pl-7 sm:flex-row sm:gap-10 sm:pl-0">
                    <div className="flex-shrink-0 sm:w-28 sm:text-right">
                      <p className="text-xs font-medium text-zinc-600 sm:pt-0.5">
                        {entry.period}
                      </p>
                    </div>

                    <div
                      className={`absolute left-[-3px] top-1 flex h-3 w-3 items-center justify-center rounded-full sm:left-[7.5rem] sm:-translate-x-1/2 ${
                        entry.current
                          ? "bg-zinc-100 ring-4 ring-[#09090b]"
                          : "border border-zinc-700 bg-[#09090b]"
                      }`}
                    />

                    <div className="flex-1 sm:pl-8">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-sm font-medium text-zinc-100">
                          {entry.title}
                        </h3>
                        <span className="text-xs text-zinc-600">
                          {entry.organization}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
