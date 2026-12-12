"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const target = lang === "en" ? "ES" : "EN";

  return (
    <button
      onClick={() => setLang(lang === "en" ? "es" : "en")}
      className="font-mono text-xs flex items-center gap-1.5 p-2.5 rounded-lg bg-gray-200 dark:bg-[#1d222e] hover:bg-gray-300 dark:hover:bg-[#252b3a] transition-colors"
      aria-label="Switch language"
      title={lang === "en" ? "Cambiar a español" : "Switch to English"}
    >
      <Languages size={16} />
      <span className="text-gray-700 dark:text-gray-300">{target}</span>
    </button>
  );
}
