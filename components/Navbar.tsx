"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, FolderGit2 } from "lucide-react";
import LanguageToggle from "@/components/LanguageToggle";
import { siteConfig } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";

function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const hydrated = useHydrated();

  return (
    <nav className="flex items-center justify-between py-6 mb-8">
      <Link
        href="/"
        className="font-mono text-sm border border-gray-600 dark:border-gray-500 rounded-md px-3 py-1.5 hover:border-cyan-500/60 hover:shadow-[0_0_16px_rgba(34,211,238,0.15)] transition-all"
      >
        <span className="text-cyan-600 dark:text-cyan-400">$</span>{" "}
        {siteConfig.shortName}
      </Link>

      <div className="flex items-center gap-3 md:gap-5 text-sm font-medium text-gray-500 dark:text-gray-400">
        <Link
          href="/works"
          className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          {t.nav.work}
        </Link>
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          aria-label="GitHub"
        >
          <FolderGit2 size={18} />
        </a>
        <LanguageToggle />
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-lg bg-gray-200 dark:bg-[#1d222e] hover:bg-gray-300 dark:hover:bg-[#252b3a] transition-colors"
          aria-label={t.nav.themeAria}
        >
          {hydrated && theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
}
