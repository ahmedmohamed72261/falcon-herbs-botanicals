"use client";

import Image from "next/image";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const LOADING_COPY: Record<Language, { title: string; subtitle: string }> = {
  en: {
    title: "Falcon Herbs",
    subtitle: "Preparing botanical catalog...",
  },
  ar: {
    title: "فالكون هيربس",
    subtitle: "جاري تحميل المحتوى النباتي...",
  },
  de: {
    title: "Falcon Herbs",
    subtitle: "Botanischer Katalog wird geladen...",
  },
  fr: {
    title: "Falcon Herbs",
    subtitle: "Chargement du catalogue botanique...",
  },
  es: {
    title: "Falcon Herbs",
    subtitle: "Cargando catálogo botánico...",
  },
};

export function GlobalLoadingView() {
  const { language } = usePreferences();
  const copy = LOADING_COPY[language] ?? LOADING_COPY.en;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#ecf5ea]/95 px-4 backdrop-blur-2xl dark:bg-[#07140e]/95">
      <div className="glass-botanical flex flex-col items-center rounded-[2rem] px-10 py-10 text-center">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-[#84cc16]/25 border-t-[#84cc16]" />
          <span
            className="absolute inset-2 animate-spin rounded-full border-2 border-[#1f6e49]/25 border-b-[#1f6e49]"
            style={{ animationDirection: "reverse", animationDuration: "1.4s" }}
          />
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white p-1 shadow-sm">
            <Image
              src="/images/falcon-herbs-logo.jpg"
              alt="Falcon Herbs"
              fill
              sizes="40px"
              className="object-contain"
            />
          </div>
        </div>
        <p className="mt-5 font-display text-lg font-extrabold text-ink">
          {copy.title}
        </p>
        <p className="mt-1 animate-pulse text-xs font-bold uppercase tracking-[0.16em] text-[#1f6e49] dark:text-[#a3e635]">
          {copy.subtitle}
        </p>
      </div>
    </div>
  );
}
