"use client";

import SectionHeading from "@/components/SectionHeading";
import { stack } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";

const categoryAccents = [
  "text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  "text-violet-600 dark:text-violet-400 border-violet-500/20",
  "text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "text-amber-600 dark:text-amber-400 border-amber-500/20",
];

export default function Stack() {
  const { t, lang } = useLanguage();

  return (
    <section id="stack" className="py-10">
      <SectionHeading>{t.sections.stack}</SectionHeading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" lang={lang}>
        {stack.map((group, index) => (
          <div
            key={group.key}
            className="card-glow rounded-xl border border-gray-200 dark:border-[#2a2f3d] bg-gray-50 dark:bg-[#12151d] p-5"
          >
            <p
              className={`font-mono text-xs tracking-widest uppercase border-b pb-3 mb-4 ${categoryAccents[index % categoryAccents.length]}`}
            >
              <span className="text-gray-300 dark:text-gray-600">$</span>{" "}
              {t.stack[group.key]}
            </p>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="font-mono text-xs px-2.5 py-1 rounded-md bg-gray-200/70 dark:bg-[#1d222e] text-gray-700 dark:text-gray-300 border border-transparent hover:border-cyan-500/40 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors cursor-default"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
