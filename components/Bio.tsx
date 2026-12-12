"use client";

import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/components/LanguageProvider";

export default function Bio() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-10">
      <SectionHeading>{t.sections.about}</SectionHeading>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[15px] md:text-base">
        {t.about}
      </p>
    </section>
  );
}
