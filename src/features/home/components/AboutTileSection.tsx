"use client";

import Image from "next/image";
import { Award, Globe2 } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const ABOUT_TILE_UI: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    body: string;
    metric1Title: string;
    metric1Sub: string;
    metric2Title: string;
    metric2Sub: string;
  }
> = {
  en: {
    eyebrow: "About Our Farms",
    heading: "Elevating Global Botanical Purity Since 1998",
    body: "Across fertile Nile Delta & Fayoum acreage, our agronomists oversee organic cultivation, gentle sun-curing, and automated Sortex optical cleaning before export.",
    metric1Title: "28+ Years Experience",
    metric1Sub: "Three decades supplying global tea packers & extractors.",
    metric2Title: "99.5% Sortex Purity",
    metric2Sub: "Automated optical laser & gravity separation standards.",
  },
  ar: {
    eyebrow: "عن مزارعنا",
    heading: "نرتقي بجودة النباتات العطرية منذ 1998",
    body: "في أراضي دلتا النيل والفيوم الخصبة، يشرف خبراؤنا الزراعيون على الزراعة العضوية والتجفيف الشمسي الهادئ والفرز الضوئي المتقدم قبل التصدير.",
    metric1Title: "+28 عاماً من الخبرة",
    metric1Sub: "نحو ثلاثة عقود في خدمة علامات الشاي والتوابل العالمية.",
    metric2Title: "99.5% نقاء Sortex",
    metric2Sub: "أعلى معايير الفرز البصري بالليزر وفصل الشوائب.",
  },
  de: {
    eyebrow: "Über Uns",
    heading: "Botanische Reinheit Seit 1998 Auf Höchstem Niveau",
    body: "Im Nildelta und in Fayoum begleiten unsere Agronomen den Bio-Anbau, die schonende Sonnentrocknung und die Sortex-Laserreinigung.",
    metric1Title: "28+ Jahre Erfahrung",
    metric1Sub: "Langjähriger Lieferant führender Tee- und Gewürzmarken.",
    metric2Title: "99,5 % Sortex-Reinheit",
    metric2Sub: "Präzise optische Laser- und Schwerkrafttrennung.",
  },
  fr: {
    eyebrow: "À Propos",
    heading: "Élever La Pureté Botanique Depuis 1998",
    body: "Dans le Delta du Nil et le Fayoum, nos agronomes supervisent la culture biologique, le séchage solaire et le tri optique Sortex avant export.",
    metric1Title: "28+ Ans d'Expérience",
    metric1Sub: "Partenaire reconnu des marques de thé et d'épices.",
    metric2Title: "Pureté 99,5 % Sortex",
    metric2Sub: "Séparation optique laser et gravimétrique certifiée.",
  },
  es: {
    eyebrow: "Sobre Nosotros",
    heading: "Elevando La Pureza Botánica Desde 1998",
    body: "En el Delta del Nilo y Fayum, nuestros agrónomos supervisan el cultivo orgánico, secado solar y selección óptica Sortex antes de exportar.",
    metric1Title: "28+ Años de Experiencia",
    metric1Sub: "Trayectoria consolidada con marcas globales de té y especias.",
    metric2Title: "Pureza 99,5 % Sortex",
    metric2Sub: "Separación óptica láser y por gravedad de alta precisión.",
  },
};

export function AboutTileSection() {
  const { language } = usePreferences();
  const ui = ABOUT_TILE_UI[language] ?? ABOUT_TILE_UI.en;

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* 3-Tile Glass Photo Collage (Adapts index-3.html about-tile-gallery) */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden rounded-[2rem] border border-white/60 shadow-xl dark:border-white/15">
                <div className="relative aspect-[4/4.8]">
                  <Image
                    src="/images/ai/about-main.jpg"
                    alt="Agronomist inspecting herbs"
                    fill
                    sizes="(max-width: 1024px) 60vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-4 pt-8">
                <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-white/60 shadow-xl dark:border-white/15">
                  <Image
                    src="/images/ai/about-inset.jpg"
                    alt="Chamomile harvest"
                    fill
                    sizes="(max-width: 1024px) 40vw, 220px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-white/60 shadow-xl dark:border-white/15">
                  <Image
                    src="/images/categories/herbs.png"
                    alt="Sun-dried Egyptian herbs"
                    fill
                    sizes="(max-width: 1024px) 40vw, 220px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy + Experience Rings */}
          <div className="lg:col-span-6 lg:ps-6">
            <div className="border-s-4 border-[#84cc16] ps-5">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6e49] dark:text-[#a3e635]">
                {ui.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                {ui.heading}
              </h2>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-body">
              {ui.body}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="glass-botanical rounded-3xl p-5">
                <div className="flex items-center gap-3.5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#1f6e49]/15 text-[#1f6e49] dark:bg-[#84cc16]/20 dark:text-[#a3e635]">
                    <Award className="h-6 w-6" />
                  </div>
                  <div className="text-2xl font-black text-ink">28+</div>
                </div>
                <h4 className="mt-4 text-base font-extrabold text-ink">
                  {ui.metric1Title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-body">
                  {ui.metric1Sub}
                </p>
              </div>

              <div className="glass-botanical rounded-3xl p-5">
                <div className="flex items-center gap-3.5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#84cc16]/25 text-[#1f6e49] dark:text-[#a3e635]">
                    <Globe2 className="h-6 w-6" />
                  </div>
                  <div className="text-2xl font-black text-ink">99.5%</div>
                </div>
                <h4 className="mt-4 text-base font-extrabold text-ink">
                  {ui.metric2Title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-body">
                  {ui.metric2Sub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
