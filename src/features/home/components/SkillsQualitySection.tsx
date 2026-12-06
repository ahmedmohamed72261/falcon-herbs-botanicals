"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const SKILLS_COPY: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    bars: { label: string; pct: number }[];
    quote: string;
    author: string;
    role: string;
  }
> = {
  en: {
    eyebrow: "Technical Precision",
    heading: "Optical Sorting & Compliance Benchmarks",
    bars: [
      { label: "Optical Sortex Color & Purity Separation", pct: 99 },
      { label: "Essential Oil & Aroma Retention Rate", pct: 95 },
      { label: "EU / US MRL & Traceability Compliance", pct: 100 },
    ],
    quote:
      "Falcon Herbs delivers consistently clean chamomile and peppermint lots with transparent ISO 17025 lab documentation on every container.",
    author: "Henrik Lindqvist",
    role: "Head of Botanical Procurement, Nordic Tea & Infusions",
  },
  ar: {
    eyebrow: "الدقة الفنية",
    heading: "معدلات النقاء وضبط الجودة والامتثال",
    bars: [
      { label: "كفاءة الفرز اللوني البصري Sortex", pct: 99 },
      { label: "الحفاظ على الزيوت العطرية الطبيعية", pct: 95 },
      { label: "الامتثال لحدود EU و FDA وتتبع الشحنات", pct: 100 },
    ],
    quote:
      "تلتزم فالكون هيربس بتوريد شحنات عالية النقاء من البابونج والنعناع مع شهادات تحليل ISO 17025 دقيقة وموثقة في كل حاوية.",
    author: "هنريك ليندكفيست",
    role: "مدير المشتريات النباتية — نورديك للشاي",
  },
  de: {
    eyebrow: "Technische Präzision",
    heading: "Sortex-Reinheit & Labor-Standards",
    bars: [
      { label: "Optische Lasersortierung Sortex", pct: 99 },
      { label: "Erhalt Ätherischer Öle", pct: 95 },
      { label: "EU / US Rückstandskonformität", pct: 100 },
    ],
    quote:
      "Falcon Herbs liefert konstant hochreine Kamillen- und Pfefferminz-Chargen mit transparenten ISO 17025 Laborberichten.",
    author: "Henrik Lindqvist",
    role: "Leiter Botanischer Einkauf, Nordic Tea",
  },
  fr: {
    eyebrow: "Précision Technique",
    heading: "Performances Optiques & Conformité",
    bars: [
      { label: "Séparation Optique Laser Sortex", pct: 99 },
      { label: "Préservation des Huiles Essentielles", pct: 95 },
      { label: "Conformité UE / FDA & Traçabilité", pct: 100 },
    ],
    quote:
      "Falcon Herbs fournit régulièrement des lots de camomille et de menthe irréprochables avec des certificats COA ISO 17025.",
    author: "Henrik Lindqvist",
    role: "Directeur Achats Botaniques, Nordic Tea",
  },
  es: {
    eyebrow: "Precisión Técnica",
    heading: "Estándares Ópticos y de Calidad",
    bars: [
      { label: "Pureza Óptica Láser Sortex", pct: 99 },
      { label: "Retención de Aceites Esenciales", pct: 95 },
      { label: "Cumplimiento UE / FDA y Trazabilidad", pct: 100 },
    ],
    quote:
      "Falcon Herbs entrega de forma constante manzanilla y menta altamente limpias con documentación ISO 17025 en cada envío.",
    author: "Henrik Lindqvist",
    role: "Director de Compras Botánicas, Nordic Tea",
  },
};

export function SkillsQualitySection() {
  const { language } = usePreferences();
  const ui = SKILLS_COPY[language] ?? SKILLS_COPY.en;

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="border-s-4 border-[#84cc16] ps-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6e49] dark:text-[#a3e635]">
                {ui.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
                {ui.heading}
              </h2>
            </div>

            <div className="mt-8 space-y-6">
              {ui.bars.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-2 flex items-center justify-between text-sm font-bold text-ink">
                    <span>{bar.label}</span>
                    <span className="text-[#1f6e49] dark:text-[#a3e635]">{bar.pct}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1f6e49] to-[#84cc16]"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-botanical overflow-hidden rounded-[2rem] p-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src="/images/categories/seeds.png"
                  alt="Sorted seeds showcase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Highlighted Testimonial Banner matching index-3.html */}
        <div className="glass-botanical mt-16 rounded-[2rem] p-8 text-center sm:p-12">
          <div className="flex items-center justify-center gap-1 text-[#eab308]">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mx-auto mt-5 max-w-3xl font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
            &ldquo;{ui.quote}&rdquo;
          </blockquote>
          <p className="mt-5 text-sm font-extrabold text-[#1f6e49] dark:text-[#a3e635]">
            {ui.author}
          </p>
          <p className="text-xs text-body">{ui.role}</p>
        </div>
      </div>
    </section>
  );
}
