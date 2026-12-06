"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbKey } from "@/lib/locales/types";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";
import { getProductBySlug } from "@/features/catalog/data/catalog.data";
import { localizeProduct } from "@/features/catalog/data/catalog.i18n";

interface PageBreadcrumbProps {
  pageKey?: BreadcrumbKey;
  productSlug?: string;
  title?: string;
  subtitle?: string;
  currentPage?: string;
}

export function PageBreadcrumb({
  pageKey,
  productSlug,
  title,
  subtitle,
  currentPage,
}: PageBreadcrumbProps) {
  const { language, t } = usePreferences();
  const mapped = pageKey ? t.breadcrumbs[pageKey] : undefined;
  const rawProduct = productSlug ? getProductBySlug(productSlug) : undefined;
  const localizedProduct = rawProduct
    ? localizeProduct(rawProduct, language)
    : undefined;

  const finalTitle = localizedProduct?.name ?? mapped?.title ?? title ?? "";
  const finalSubtitle =
    localizedProduct?.scientificName ?? mapped?.subtitle ?? subtitle ?? "";
  const finalCurrent =
    localizedProduct?.name ?? mapped?.current ?? currentPage ?? "";

  return (
    <section className="relative -mt-[76px] overflow-hidden bg-[#0a1d14] pb-20 pt-[124px] text-white sm:pb-24 sm:pt-[140px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_25%,rgba(132,204,22,0.22),transparent_32rem),radial-gradient(circle_at_20%_80%,rgba(31,110,73,0.34),transparent_28rem)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#84cc16]/35 bg-[#84cc16]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#bef264]">
          {finalSubtitle}
        </span>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
          {finalTitle}
        </h1>
        <nav
          aria-label="Breadcrumb"
          className="mt-5 flex items-center justify-center gap-2 text-sm text-white/70"
        >
          <Link href="/" className="font-semibold text-white hover:text-[#d6a757]">
            {t.nav.home}
          </Link>
          <ChevronRight className="h-4 w-4 text-[#d6a757] rtl:rotate-180" />
          <span className="font-semibold text-[#d6a757]">{finalCurrent}</span>
        </nav>
      </div>
    </section>
  );
}
