"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Leaf, ShieldCheck } from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

interface GalleryPillar {
  title: string;
  sub: string;
  image: string;
  href: string;
}

const HERO3_COPY: Record<
  Language,
  {
    badge: string;
    headlineTop: string;
    headlineAccent: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statChip: string;
    pillars: GalleryPillar[];
  }
> = {
  en: {
    badge: "Direct Nile Growers · Est. 1998",
    headlineTop: "Botanical Harvests",
    headlineAccent: "Sorted For Pure Aroma",
    description:
      "Sun-cured Nile Valley aromatic leaves, glowing whole flowers, and Sortex-cleaned spices processed with full batch traceability for global tea & food brands.",
    ctaPrimary: "Explore Catalog",
    ctaSecondary: "View Certificates",
    statChip: "99.5% Optical Sortex · Batch COA",
    pillars: [
      {
        title: "Culinary & Tea Herbs",
        sub: "Peppermint, Basil, Spearmint",
        image: "/images/ai/about-main.jpg",
        href: "/products?category=herbs",
      },
      {
        title: "Whole Dried Flowers",
        sub: "Chamomile, Hibiscus, Calendula",
        image: "/images/categories/Dried_Flowers.png",
        href: "/products?category=dried-flowers",
      },
      {
        title: "Aromatic Spices",
        sub: "Cumin, Coriander, Chili, Clove",
        image: "/images/categories/spices.png",
        href: "/products?category=spices",
      },
      {
        title: "Pure Optical Seeds",
        sub: "Fennel, Nigella, Fenugreek",
        image: "/images/categories/seeds.png",
        href: "/products?category=seeds",
      },
    ],
  },
  ar: {
    badge: "مزارع النيل المباشرة · منذ 1998",
    headlineTop: "محاصيل نباتية",
    headlineAccent: "منقاة لنقاء العطر والطعم",
    description:
      "أوراق عطرية مجففة تحت شمس وادي النيل، أزهار كاملة زاهية، وتوابل مفروزة ضوئياً بتقنية Sortex مع تتبع كامل للشحنات لكبرى علامات الشاي والأغذية.",
    ctaPrimary: "استكشف الكتالوج",
    ctaSecondary: "عرض الشهادات",
    statChip: "نقاء ضوئي 99.5% · شهادة COA",
    pillars: [
      {
        title: "الأعشاب العطرية والشاي",
        sub: "نعناع فلفلي، ريحان، نعناع بلدي",
        image: "/images/ai/about-main.jpg",
        href: "/products?category=herbs",
      },
      {
        title: "الأزهار المجففة الكاملة",
        sub: "بابونج، كركديه، كالينديولا",
        image: "/images/categories/Dried_Flowers.png",
        href: "/products?category=dried-flowers",
      },
      {
        title: "التوابل والبهارات",
        sub: "كمون، كزبرة، فلفل حار، قرنفل",
        image: "/images/categories/spices.png",
        href: "/products?category=spices",
      },
      {
        title: "البذور المفروزة بصرياً",
        sub: "شمر، حبة البركة، حلبة",
        image: "/images/categories/seeds.png",
        href: "/products?category=seeds",
      },
    ],
  },
  de: {
    badge: "Direkter Niltal-Anbau · Seit 1998",
    headlineTop: "Botanische Ernten",
    headlineAccent: "Sortiert Für Reines Aroma",
    description:
      "Sonnengetrocknete Kräuter, leuchtende ganze Blüten und Sortex-gereinigte Gewürze mit lückenloser Chargenrückverfolgbarkeit für globale Marken.",
    ctaPrimary: "Katalog entdecken",
    ctaSecondary: "Zertifikate öffnen",
    statChip: "99,5 % Sortex-Optik · Labor-COA",
    pillars: [
      {
        title: "Tee- & Küchenkräuter",
        sub: "Pfefferminze, Basilikum, Krauseminze",
        image: "/images/ai/about-main.jpg",
        href: "/products?category=herbs",
      },
      {
        title: "Ganze Trockenblüten",
        sub: "Kamille, Hibiskus, Ringelblume",
        image: "/images/categories/Dried_Flowers.png",
        href: "/products?category=dried-flowers",
      },
      {
        title: "Aromatische Gewürze",
        sub: "Kreuzkümmel, Koriander, Chili",
        image: "/images/categories/spices.png",
        href: "/products?category=spices",
      },
      {
        title: "Reine Export-Saaten",
        sub: "Fenchel, Schwarzkümmel, Bockshorn",
        image: "/images/categories/seeds.png",
        href: "/products?category=seeds",
      },
    ],
  },
  fr: {
    badge: "Cultures Directes du Nil · 1998",
    headlineTop: "Récoltes Botaniques",
    headlineAccent: "Triées Pour L'Arôme Pur",
    description:
      "Feuilles aromatiques séchées au soleil, fleurs entières et épices nettoyées au laser Sortex avec traçabilité intégrale pour l'export.",
    ctaPrimary: "Explorer le Catalogue",
    ctaSecondary: "Voir Certificats",
    statChip: "Pureté 99,5 % Sortex · COA",
    pillars: [
      {
        title: "Herbes & Infusions",
        sub: "Menthe Poivrée, Basilic, Menthe",
        image: "/images/ai/about-main.jpg",
        href: "/products?category=herbs",
      },
      {
        title: "Fleurs Entières Séchées",
        sub: "Camomille, Hibiscus, Calendula",
        image: "/images/categories/Dried_Flowers.png",
        href: "/products?category=dried-flowers",
      },
      {
        title: "Épices Aromatiques",
        sub: "Cumin, Coriandre, Piment, Clou",
        image: "/images/categories/spices.png",
        href: "/products?category=spices",
      },
      {
        title: "Graines Optiques Pures",
        sub: "Fenouil, Nigelle, Fenugrec",
        image: "/images/categories/seeds.png",
        href: "/products?category=seeds",
      },
    ],
  },
  es: {
    badge: "Cultivo Directo del Nilo · 1998",
    headlineTop: "Cosechas Botánicas",
    headlineAccent: "Puro Aroma De Exportación",
    description:
      "Hojas aromáticas secadas al sol, flores enteras vibrantes y especias purificadas con tecnología óptica Sortex y trazabilidad completa.",
    ctaPrimary: "Explorar Catálogo",
    ctaSecondary: "Ver Certificados",
    statChip: "Pureza 99,5 % Sortex · COA",
    pillars: [
      {
        title: "Hierbas Culinarias y Té",
        sub: "Menta Piperita, Albahaca, Yerbabuena",
        image: "/images/ai/about-main.jpg",
        href: "/products?category=herbs",
      },
      {
        title: "Flores Secas Enteras",
        sub: "Manzanilla, Hibisco, Caléndula",
        image: "/images/categories/Dried_Flowers.png",
        href: "/products?category=dried-flowers",
      },
      {
        title: "Especias Aromáticas",
        sub: "Comino, Cilantro, Chile, Clavo",
        image: "/images/categories/spices.png",
        href: "/products?category=spices",
      },
      {
        title: "Semillas de Alta Pureza",
        sub: "Hinojo, Nigella, Fenogreco",
        image: "/images/categories/seeds.png",
        href: "/products?category=seeds",
      },
    ],
  },
};

export function HeroBannerThree() {
  const { language } = usePreferences();
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const ui = HERO3_COPY[language] ?? HERO3_COPY.en;

  return (
    <section className="relative -mt-[76px] overflow-hidden bg-gradient-to-b from-[#eef7ec] via-[#f7fbf5] to-[#ecf5ea] pb-16 pt-[112px] dark:from-[#07140e] dark:via-[#0b1f16] dark:to-[#07140e] sm:pb-24 sm:pt-[124px]">
      {/* Translucent Ambient Sage & Citrus-Lime Orbs (Visible in BOTH Light and Dark!) */}
      <div className="pointer-events-none absolute -start-24 top-10 h-96 w-96 rounded-full bg-[#84cc16]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -end-20 top-24 h-[420px] w-[420px] rounded-full bg-[#1f6e49]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Widescreen Editorial Split Header (Headline Left + Description/CTAs Right) */}
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="glass-botanical inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#1f6e49] dark:text-[#bef264]">
              <Sparkles className="h-3.5 w-3.5 text-[#84cc16]" />
              {ui.badge}
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.12] tracking-tight text-ink sm:text-6xl xl:text-[4.25rem]">
              <span className="block">{ui.headlineTop}</span>
              <span className="mt-1 block bg-gradient-to-r from-[#1f6e49] to-[#65a30d] bg-clip-text text-transparent dark:from-[#bef264] dark:to-[#84cc16]">
                {ui.headlineAccent}
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-body sm:text-lg">
              {ui.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f6e49] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_34px_rgba(31,110,73,0.28)] transition hover:-translate-y-0.5 hover:bg-[#155336] dark:bg-[#84cc16] dark:text-[#07140e] dark:hover:bg-[#a3e635]"
              >
                <span>{ui.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/certificates"
                className="glass-botanical inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:border-[#84cc16]"
              >
                <ShieldCheck className="h-4 w-4 text-[#1f6e49] dark:text-[#84cc16]" />
                <span>{ui.ctaSecondary}</span>
              </Link>
            </div>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1f6e49] dark:text-[#a3e635]">
              <Leaf className="h-3.5 w-3.5" />
              {ui.statChip}
            </p>
          </div>
        </div>

        {/* Bottom Panoramic Staggered 4-Pillar Vertical Photo Deck (Zero side split!) */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {ui.pillars.map((pillar, idx) => {
            const isElevated = idx % 2 === 1;
            const isHighlighted = hoveredIdx === idx;
            return (
              <Link
                key={pillar.href}
                href={pillar.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={`group relative overflow-hidden rounded-[2rem] border p-2.5 transition-all duration-300 hover:-translate-y-2 ${isElevated ? "lg:translate-y-6" : ""
                  } ${isHighlighted
                    ? "border-[#84cc16] bg-white/80 shadow-[0_24px_60px_-14px_rgba(31,110,73,0.28)] backdrop-blur-2xl dark:bg-white/[0.12]"
                    : "glass-botanical"
                  }`}
              >
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    priority={idx === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07140e]/90 via-[#07140e]/20 to-transparent" />
                  <span className="absolute start-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#07140e]/75 text-xs font-black text-[#bef264] backdrop-blur-md">
                    0{idx + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-bold text-[#bef264]">
                      {pillar.sub}
                    </p>
                    <h2 className="mt-1 flex items-center justify-between text-lg font-extrabold text-white">
                      <span>{pillar.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#84cc16] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </h2>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
