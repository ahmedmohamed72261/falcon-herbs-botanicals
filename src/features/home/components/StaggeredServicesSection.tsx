"use client";

import Link from "next/link";
import { Leaf, Sparkles, PackageCheck, ArrowRight } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const STAGGERED_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    readMore: string;
    items: { title: string; desc: string }[];
  }
> = {
  en: {
    eyebrow: "Services",
    title: "What We Do Best",
    readMore: "Explore Service",
    items: [
      {
        title: "Organic Farm Cultivation",
        desc: "Traceable seasonal harvesting across Fayoum and Nile Delta organic soils without synthetic pesticides.",
      },
      {
        title: "Sortex & Steam Cleaning",
        desc: "Multi-stage aspiration, gravity tables, laser optical sorting, and steam sterilization meeting strict EU MRLs.",
      },
      {
        title: "Custom Cut & Export Packing",
        desc: "Tea-bag cut (TBC), coarse rub, or fine powders packed in lined kraft sacks ready for 20ft/40ft dispatch.",
      },
    ],
  },
  ar: {
    eyebrow: "خدماتنا",
    title: "ما نتميز به",
    readMore: "تفاصيل الخدمة",
    items: [
      {
        title: "زراعة عضوية متتبعة",
        desc: "حصاد موسمي موثق في أراضي الفيوم ودلتا النيل بدون أي مبيدات كيميائية.",
      },
      {
        title: "فرز Sortex وتعقيم بالبخار",
        desc: "تنقية هوائية وغربلة ضوئية بالليزر وتعقيم بالبخار وفق حدود المبيدات الأوروبية الصارمة.",
      },
      {
        title: "قطع مخصصة وتعبئة تصديرية",
        desc: "قطع مخصصة لأكياس الشاي والتوابل وتعبئة آمنة في أكياس كرافت مبطنة للحاويات.",
      },
    ],
  },
  de: {
    eyebrow: "Leistungen",
    title: "Unsere Kernkompetenzen",
    readMore: "Mehr erfahren",
    items: [
      {
        title: "Bio-Vertragsanbau",
        desc: "Rückverfolgbare Ernten aus Fayoum und dem Nildelta ohne synthetische Pestizide.",
      },
      {
        title: "Sortex- & Dampfreinigung",
        desc: "Lasersortierung, Steinauslesung und Dampfentkeimung gemäß EU-Rückstandsnormen.",
      },
      {
        title: "Teeschnitt & Exportverpackung",
        desc: "Präzise TBC-Schnitte und feuchtegeschützte Kraftsäcke für weltweite Seecontainer.",
      },
    ],
  },
  fr: {
    eyebrow: "Services",
    title: "Notre Savoir-Faire",
    readMore: "Découvrir",
    items: [
      {
        title: "Culture Bio Contractuelle",
        desc: "Récoltes traçables du Fayoum et du Delta du Nil sans pesticides synthétiques.",
      },
      {
        title: "Tri Sortex & Stérilisation",
        desc: "Séparation optique laser et traitement vapeur conformes aux LMR européennes.",
      },
      {
        title: "Coupe Sur Mesure & Export",
        desc: "Coupes infusettes (TBC) et emballages multicouches prêts pour l'expédition FCL.",
      },
    ],
  },
  es: {
    eyebrow: "Servicios",
    title: "Lo Que Hacemos",
    readMore: "Explorar",
    items: [
      {
        title: "Cultivo Orgánico Directo",
        desc: "Cosechas trazables en Fayum y el Delta del Nilo libres de pesticidas sintéticos.",
      },
      {
        title: "Limpieza Sortex y Vapor",
        desc: "Selección óptica láser y esterilización natural cumpliendo límites MRL de la UE.",
      },
      {
        title: "Corte a Medida y Embalaje",
        desc: "Cortes TBC para té y sacos kraft multicapa listos para contenedores internacionales.",
      },
    ],
  },
};

const ICONS = [Leaf, Sparkles, PackageCheck];

export function StaggeredServicesSection() {
  const { language } = usePreferences();
  const ui = STAGGERED_COPY[language] ?? STAGGERED_COPY.en;

  return (
    <section className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6e49] dark:text-[#a3e635]">
            {ui.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-ink sm:text-5xl">
            {ui.title}
          </h2>
        </div>

        {/* Staggered 3-Step Cards matching index-3.html geometry */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {ui.items.map((item, idx) => {
            const Icon = ICONS[idx];
            const staggerOffset =
              idx === 1 ? "lg:mt-8" : idx === 2 ? "lg:mt-16" : "";
            const isHighlighted = idx === 2;
            return (
              <div
                key={item.title}
                className={`rounded-[2rem] p-8 text-center transition duration-300 hover:-translate-y-2 ${staggerOffset} ${
                  isHighlighted
                    ? "bg-[#1f6e49] text-white shadow-[0_24px_70px_-14px_rgba(31,110,73,0.45)]"
                    : "glass-botanical"
                }`}
              >
                <div
                  className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ${
                    isHighlighted
                      ? "bg-[#84cc16] text-[#07140e]"
                      : "bg-[#1f6e49]/15 text-[#1f6e49] dark:bg-[#84cc16]/20 dark:text-[#a3e635]"
                  }`}
                >
                  <Icon className="h-8 w-8" />
                </div>
                <h3
                  className={`mt-6 text-xl font-extrabold ${
                    isHighlighted ? "text-white" : "text-ink"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isHighlighted ? "text-white/85" : "text-body"
                  }`}
                >
                  {item.desc}
                </p>
                <Link
                  href="/services"
                  className={`mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider ${
                    isHighlighted
                      ? "text-[#bef264] hover:text-white"
                      : "text-[#1f6e49] hover:text-[#84cc16] dark:text-[#a3e635]"
                  }`}
                >
                  <span>{ui.readMore}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
