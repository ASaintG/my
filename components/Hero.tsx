"use client";

import Terminal from "@/components/Terminal";
import { siteConfig } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="flex flex-col items-center text-center py-14 md:py-20">
      <div className="font-mono text-xs md:text-sm px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 mb-8">
        <span className="text-gray-500 dark:text-gray-500">~/</span>{" "}
        {t.hero.badge}
      </div>

      <h1 className="font-mono text-3xl md:text-5xl font-bold tracking-tight mb-4">
        {siteConfig.name}
      </h1>

      <p className="font-mono text-lg md:text-xl bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
        {t.hero.subtitle}
      </p>

      <Terminal />
    </section>
  );
}
