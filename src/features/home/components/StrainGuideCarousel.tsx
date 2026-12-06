"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/features/catalog/data/catalog.data";
import { getCategoryLabel, localizeProduct } from "@/features/catalog/data/catalog.i18n";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const GUIDE_COPY: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    cta: string;
  }
> = {
  en: {
    eyebrow: "Explore Variety Index",
    heading: "Botanical Code & Origin Reference",
    cta: "Full 51-Product Index",
  },
  ar: {
    eyebrow: "دليل الأصناف التصديرية",
    heading: "المرجع السريع للأعشاب والتوابل والبذور",
    cta: "عرض الكتالوج الكامل (51 منتجاً)",
  },
  de: {
    eyebrow: "Sorten-Verzeichnis",
    heading: "Schnellübersicht Unserer Botanicals",
    cta: "Alle 51 Exportprodukte",
  },
  fr: {
    eyebrow: "Index des Variétés",
    heading: "Répertoire Rapide des Plantes & Graines",
    cta: "Catalogue Complet (51)",
  },
  es: {
    eyebrow: "Índice Botánico",
    heading: "Referencia Rápida de Variedades",
    cta: "Ver Catálogo Completo (51)",
  },
};

const FEATURED_CODES = [
  { code: "Ch", slug: "chamomile" },
  { code: "Pe", slug: "peppermint" },
  { code: "Ba", slug: "basil" },
  { code: "Hi", slug: "hibiscus" },
  { code: "Cu", slug: "cumin" },
  { code: "Ni", slug: "nigella_sativa" },
  { code: "Fe", slug: "fennel" },
  { code: "Sa", slug: "sage" },
];

export function StrainGuideCarousel() {
  const { language } = usePreferences();
  const ui = GUIDE_COPY[language] ?? GUIDE_COPY.en;

  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-s-4 border-[#84cc16] ps-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6e49] dark:text-[#a3e635]">
              {ui.eyebrow}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
              {ui.heading}
            </h2>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-full bg-[#1f6e49] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#155336] dark:bg-[#84cc16] dark:text-[#07140e]"
          >
            <span>{ui.cta}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>

        {/* Iconic Dual-Tone Periodic/Variety Code Cards matching index-3.html */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {FEATURED_CODES.map((entry, idx) => {
            const raw = PRODUCTS.find((p) => p.slug === entry.slug);
            if (!raw) return null;
            const item = localizeProduct(raw, language);
            const isDarkTile = idx % 2 === 0;
            return (
              <Link
                key={entry.slug}
                href={`/products/${entry.slug}`}
                className={`group flex flex-col justify-between rounded-2xl p-4 transition hover:-translate-y-1.5 ${
                  isDarkTile
                    ? "bg-[#0d2118] text-white shadow-xl ring-1 ring-white/15 hover:ring-[#84cc16]"
                    : "glass-botanical hover:border-[#84cc16]"
                }`}
              >
                <span
                  className={`inline-block w-fit rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                    isDarkTile
                      ? "bg-[#84cc16]/20 text-[#bef264]"
                      : "bg-[#1f6e49]/15 text-[#1f6e49] dark:bg-[#84cc16]/20 dark:text-[#a3e635]"
                  }`}
                >
                  {getCategoryLabel(item.category, language)}
                </span>
                <div className="my-4">
                  <span
                    className={`font-display text-3xl font-bold ${
                      isDarkTile ? "text-[#a3e635]" : "text-[#1f6e49] dark:text-[#a3e635]"
                    }`}
                  >
                    {entry.code}
                  </span>
                  <h4
                    className={`mt-1 line-clamp-1 text-sm font-extrabold ${
                      isDarkTile ? "text-white" : "text-ink"
                    }`}
                  >
                    {item.name}
                  </h4>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
