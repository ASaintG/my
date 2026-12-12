"use client";

import SectionHeading from "@/components/SectionHeading";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Timeline() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-10">
      <SectionHeading>{t.sections.experience}</SectionHeading>

      <ol className="relative ml-1.5 border-l border-gray-200 dark:border-[#2a2f3d] space-y-8">
        {t.experience.map((job, index) => (
          <li key={`${job.company}-${index}`} className="relative pl-8">
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 ring-4 ring-cyan-500/10 transition-all" />

            <div className="card-glow rounded-xl border border-gray-200 dark:border-[#2a2f3d] bg-gray-50 dark:bg-[#12151d] p-5 md:p-6 group">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-4 mb-3">
                <div>
                  <h3 className="font-semibold text-sm md:text-[15px] text-gray-900 dark:text-gray-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                    {job.role}
                  </h3>
                  <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400 mt-0.5">
                    @{job.company}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-gray-200/70 dark:bg-[#1d222e] text-gray-600 dark:text-gray-400">
                    {job.period}
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/20 inline-flex items-center gap-1">
                    <MapPin size={11} />
                    {job.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-2">
                {job.bullets.map((bullet, i) => (
                  <li
                    key={`${job.company}-bullet-${i}`}
                    className="flex gap-2.5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed"
                  >
                    <span className="font-mono text-cyan-600 dark:text-cyan-500 shrink-0 select-none">
                      ▸
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <ol className="relative ml-1.5 border-l border-gray-200 dark:border-[#2a2f3d] space-y-6 mt-8 pt-6 border-t border-dashed border-gray-200 dark:border-[#2a2f3d]">
        {t.education.map((item, index) => (
          <li key={`${item.period}-${index}`} className="relative pl-8 group">
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-violet-400 ring-4 ring-violet-400/10 group-hover:ring-violet-400/25 transition-all" />
            <p className="font-mono text-xs text-gray-400 dark:text-gray-500 mb-1">
              {item.period}
            </p>
            <p className="text-sm md:text-[15px] text-gray-700 dark:text-gray-300 group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
              {item.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
