"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Sparkles,
  Globe2,
  FlaskConical,
  Lock,
} from "lucide-react";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import type { Language } from "@/lib/i18n";

const CTA_AND_FEATURES: Record<
  Language,
  {
    ctaTag: string;
    ctaHeading: string;
    ctaDesc: string;
    ctaBtn: string;
    whyTag: string;
    whyHeading: string;
    learnMore: string;
    leftFeatures: { title: string; desc: string }[];
    rightFeatures: { title: string; desc: string }[];
  }
> = {
  en: {
    ctaTag: "Get A Quote",
    ctaHeading: "We Guarantee 100% Pure Egyptian Botanicals",
    ctaDesc:
      "Every export lot leaves our 10th of Ramadan facility with third-party MRL, microbiology, and optical purity certificates.",
    ctaBtn: "Request Proforma",
    whyTag: "Why Us",
    whyHeading: "Why Global Brands Choose Falcon Herbs",
    learnMore: "View Certificates",
    leftFeatures: [
      {
        title: "100% Natural Sun-Drying",
        desc: "Natural shade & solar curing preserving rich essential oils and natural chlorophyll.",
      },
      {
        title: "Certified Organic Sourcing",
        desc: "Audited acreage under USDA Organic, EU Organic, and NOP standards.",
      },
      {
        title: "Steam Sterilization Line",
        desc: "Chemical-free microbial reduction tailored to EU & US tea packer limits.",
      },
    ],
    rightFeatures: [
      {
        title: "ISO 17025 Lab Testing",
        desc: "Pre-shipment COA verifying heavy metals, moisture, and zero PAHs.",
      },
      {
        title: "45+ Global Ports",
        desc: "Scheduled FCL/LCL dispatch via Alexandria, Damietta, and Cairo Air Cargo.",
      },
      {
        title: "Full Batch Traceability",
        desc: "Every multi-wall kraft bag carries its farm harvest lot and QR identity.",
      },
    ],
  },
  ar: {
    ctaTag: "طلب عرض سعر",
    ctaHeading: "نضمن نباتات وأعشاب مصرية نقية 100%",
    ctaDesc:
      "كل شحنة تصديرية تغادر منشأتنا مرفقة بتقارير متبقيات المبيدات والميكروبيولوجي وشهادات النقاء الضوئي.",
    ctaBtn: "اطلب فاتورة مبدئية",
    whyTag: "لماذا نحن",
    whyHeading: "لماذا تختار المصانع العالمية فالكون هيربس",
    learnMore: "عرض الشهادات",
    leftFeatures: [
      {
        title: "تجفيف شمسي طبيعي 100%",
        desc: "تجفيف هادئ يحافظ على الزيوت العطرية والنكهة واللون الأخضر الطبيعي.",
      },
      {
        title: "زراعة عضوية معتمدة",
        desc: "مزارع مدققة وفق معايير USDA Organic و EU Organic الدولية.",
      },
      {
        title: "خط تعقيم بالبخار الطبيعي",
        desc: "تقليل آمن للأحمال الميكروبية بدون أي مواد كيميائية لمصانع الشاي.",
      },
    ],
    rightFeatures: [
      {
        title: "مختبرات ISO 17025",
        desc: "شهادة تحليل COA قبل الشحن لفحص الرطوبة والمعادن والمتبقيات.",
      },
      {
        title: "التوصيل لـ 45+ ميناء",
        desc: "شحن منتظم بالحاويات عبر الإسكندرية ودمياط والشحن الجوي.",
      },
      {
        title: "تتبع كامل لكل دفعة",
        desc: "كل كيس يحمل كود الدفعة والمزرعة لتتبع كامل من الحقل إلى المستورد.",
      },
    ],
  },
  de: {
    ctaTag: "Angebot Anfordern",
    ctaHeading: "100 % Reine Ägyptische Bio-Botanicals",
    ctaDesc:
      "Jede Exportcharge verlässt unser Werk mit MRL-, Mikrobiologie- und Sortex-Reinheitszertifikat.",
    ctaBtn: "Proforma anfordern",
    whyTag: "Warum Wir",
    whyHeading: "Warum Internationale Einkäufer Uns Wählen",
    learnMore: "Zertifikate ansehen",
    leftFeatures: [
      {
        title: "100 % Natürliche Trocknung",
        desc: "Schattig-sonnige Trocknung bewahrt ätherische Öle und natürliche Farbe.",
      },
      {
        title: "Zertifizierter Bio-Anbau",
        desc: "Auditierte Flächen nach EU-Bio, USDA Organic und NOP Richtlinien.",
      },
      {
        title: "Dampfsterilisationslinie",
        desc: "Chemiefreie Keimreduktion für strenge europäische Teestandards.",
      },
    ],
    rightFeatures: [
      {
        title: "ISO 17025 Laboranalytik",
        desc: "Vorab-COA für Feuchte, Pestizidrückstände und Schwermetalle.",
      },
      {
        title: "45+ Zielhäfen Weltweit",
        desc: "Planmäßiger FCL/LCL-Versand ab Alexandria und Damietta.",
      },
      {
        title: "Vollständige Chargen-ID",
        desc: "Jeder Kraftsack trägt die exakte Feld- und Ernterückverfolgung.",
      },
    ],
  },
  fr: {
    ctaTag: "Devis Export",
    ctaHeading: "Plantes Égyptiennes Pures À 100 %",
    ctaDesc:
      "Chaque lot quitte notre site avec des analyses MRL, microbiologiques et un certificat COA complet.",
    ctaBtn: "Demander une Proforma",
    whyTag: "Nos Atouts",
    whyHeading: "Pourquoi Choisir Falcon Herbs",
    learnMore: "Voir les Certificats",
    leftFeatures: [
      {
        title: "Séchage Solaire Naturel",
        desc: "Séchage doux préservant la couleur vive et les huiles essentielles.",
      },
      {
        title: "Origines Bio Certifiées",
        desc: "Cultures auditées selon les référentiels USDA Organic et UE.",
      },
      {
        title: "Stérilisation Vapeur Douce",
        desc: "Débactérisation naturelle conforme aux cahiers des charges tisanes.",
      },
    ],
    rightFeatures: [
      {
        title: "Analyses ISO 17025",
        desc: "Certificat d'analyse COA transmis avant chaque embarquement.",
      },
      {
        title: "45+ Ports Desservis",
        desc: "Logistique maritime FCL et fret aérien depuis Alexandrie et Le Caire.",
      },
      {
        title: "Traçabilité Intégrale",
        desc: "Chaque sac est identifié de la parcelle au conteneur final.",
      },
    ],
  },
  es: {
    ctaTag: "Solicitar Cotización",
    ctaHeading: "Garantizamos Botánicos Egipcios 100 % Puros",
    ctaDesc:
      "Cada lote sale con análisis de residuos MRL, microbiología y pureza óptica certificada.",
    ctaBtn: "Pedir Proforma",
    whyTag: "Por Qué Elegirnos",
    whyHeading: "Por Qué Eligen Falcon Herbs",
    learnMore: "Ver Certificados",
    leftFeatures: [
      {
        title: "Secado Solar Natural",
        desc: "Curado cuidadoso que conserva aceites esenciales y color vibrante.",
      },
      {
        title: "Cultivo Orgánico Certificado",
        desc: "Campos auditados bajo normas USDA Organic y Unión Europea.",
      },
      {
        title: "Esterilización por Vapor",
        desc: "Reducción microbiana sin químicos para líneas de infusión.",
      },
    ],
    rightFeatures: [
      {
        title: "Laboratorio ISO 17025",
        desc: "COA previo al embarque cubriendo humedad y metales pesados.",
      },
      {
        title: "45+ Puertos Mundiales",
        desc: "Despacho marítimo FCL/LCL desde Alejandría y Damieta.",
      },
      {
        title: "Trazabilidad por Lote",
        desc: "Identificación completa de finca a contenedor en cada saco.",
      },
    ],
  },
};

const LEFT_ICONS = [Leaf, Sparkles, ShieldCheck];
const RIGHT_ICONS = [FlaskConical, Globe2, Lock];

export function OrganicCtaBanner() {
  const { language } = usePreferences();
  const ui = CTA_AND_FEATURES[language] ?? CTA_AND_FEATURES.en;

  return (
    <>
      {/* Call To Action Showcase Card */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0a1d14] text-white shadow-2xl">
            <div className="pointer-events-none absolute -end-20 -top-20 h-80 w-80 rounded-full bg-[#84cc16]/25 blur-[110px]" />
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 lg:col-span-5">
                <Image
                  src="/images/ai/hero-2.jpg"
                  alt="Pure organic herbs jars showcase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7 lg:ps-6">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#a3e635]">
                  {ui.ctaTag}
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">
                  {ui.ctaHeading}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {ui.ctaDesc}
                </p>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#84cc16] px-7 py-3.5 text-sm font-black text-[#07140e] shadow-lg transition hover:bg-[#a3e635]"
                >
                  <span>{ui.ctaBtn}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Symmetrical 6-Feature Showcase flanking Botanical Centerpiece (index-3.html style) */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-s-4 border-[#84cc16] ps-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6e49] dark:text-[#a3e635]">
                {ui.whyTag}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
                {ui.whyHeading}
              </h2>
            </div>
            <Link
              href="/certificates"
              className="rounded-full bg-[#1f6e49] px-6 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#155336] dark:bg-[#84cc16] dark:text-[#07140e]"
            >
              {ui.learnMore}
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-4">
              {ui.leftFeatures.map((item, idx) => {
                const Icon = LEFT_ICONS[idx];
                return (
                  <div key={item.title} className="glass-botanical rounded-3xl p-6">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 shrink-0 text-[#1f6e49] dark:text-[#a3e635]" />
                      <h4 className="text-base font-extrabold text-ink">{item.title}</h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-body">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-full border-4 border-white/75 shadow-2xl lg:col-span-4 dark:border-white/15">
              <Image
                src="/images/categories/Botanicals.png"
                alt="Falcon Herbs botanicals"
                fill
                sizes="340px"
                className="object-cover"
              />
            </div>

            <div className="space-y-5 lg:col-span-4">
              {ui.rightFeatures.map((item, idx) => {
                const Icon = RIGHT_ICONS[idx];
                return (
                  <div key={item.title} className="glass-botanical rounded-3xl p-6">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 shrink-0 text-[#1f6e49] dark:text-[#a3e635]" />
                      <h4 className="text-base font-extrabold text-ink">{item.title}</h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-body">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
