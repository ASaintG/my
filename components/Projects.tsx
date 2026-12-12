"use client";

import {
  Server,
  Database,
  LayoutDashboard,
  Workflow,
  Webhook,
  Bot,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { featuredProject, botProject, showcaseProjects } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import Image from "next/image";

const icons: Record<string, LucideIcon> = {
  server: Server,
  database: Database,
  layoutDashboard: LayoutDashboard,
  workflow: Workflow,
  webhook: Webhook,
  bot: Bot,
};

type Accent = {
  card: string;
  icon: string;
  text: string;
};

const accents: Accent[] = [
  {
    card: "card-glow",
    icon: "text-cyan-500 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    text: "text-cyan-700 dark:text-cyan-400",
  },
  {
    card: "card-glow-purple",
    icon: "text-violet-500 dark:text-violet-400 bg-violet-500/10 border-violet-500/25",
    text: "text-violet-700 dark:text-violet-400",
  },
  {
    card: "card-glow-purple",
    icon: "text-violet-500 dark:text-violet-400 bg-violet-500/10 border-violet-500/25",
    text: "text-violet-700 dark:text-violet-400",
  },
  {
    card: "card-glow",
    icon: "text-cyan-500 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    text: "text-cyan-700 dark:text-cyan-400",
  },
];

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-10">
      <SectionHeading>{t.sections.projects}</SectionHeading>

      {/* Featured: qemuvisor (full width) */}
      <a
        href={featuredProject.href}
        className="card-glow group grid grid-cols-1 md:grid-cols-2 gap-8 rounded-xl border border-gray-200 dark:border-[#2a2f3d] bg-gray-50 dark:bg-[#12151d] p-6 md:p-8 mb-6"
      >
        <div className="flex flex-col justify-center order-2 md:order-1">
          <div className="flex items-center gap-3 mb-3">
            <span className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <Server size={22} />
            </span>
            <h3 className="font-mono text-xl md:text-2xl font-bold tracking-tight group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
              {t.featured.title}
            </h3>
          </div>

          <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400 mb-4">
            {t.featured.stack}
          </p>

          <p className="text-sm md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed">
            {t.featured.description}
          </p>

          <span className="font-mono text-xs text-gray-400 dark:text-gray-500 mt-6 inline-flex items-center gap-2 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
            <span className="text-emerald-500 dark:text-emerald-400">$</span>{" "}
            {t.featured.cta}
          </span>
        </div>

        {/* [img] screenshot placeholder */}
        <div className="order-1 md:order-2">
          <div className="relative aspect-video rounded-lg border-2 border-dashed border-gray-300 dark:border-[#2a2f3d] grid-pattern overflow-hidden hover:border-cyan-500/50 transition-colors">
            <Image
              src="/qemuvisor.png"
              alt="qemuvisor - Gestor de VMs con QEMU y Rust"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </a>

      {/* botW (full width, GitHub) */}
      <a
        href={botProject.href}
        target="_blank"
        rel="noopener noreferrer"
        className="card-glow group flex flex-col rounded-xl border border-gray-200 dark:border-[#2a2f3d] bg-gray-50 dark:bg-[#12151d] p-6 md:p-8 mb-6"
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
              <Bot size={22} />
            </span>
            <h3 className="font-mono text-xl md:text-2xl font-bold tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
              {t.botW.title}
            </h3>
          </div>
          <ArrowUpRight
            size={18}
            className="text-gray-300 dark:text-gray-600 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
          />
        </div>

        <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400 mb-4">
          {t.botW.stack}
        </p>

        <p className="text-sm md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed">
          {t.botW.description}
        </p>

        <span className="font-mono text-xs text-gray-400 dark:text-gray-500 mt-6 inline-flex items-center gap-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          <span className="text-cyan-500 dark:text-cyan-400">$</span>{" "}
          {t.botW.cta}
        </span>
      </a>

      {/* Enterprise projects: 2x2 grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {showcaseProjects.map((entry, index) => {
          const Icon = icons[entry.icon] ?? Workflow;
          const project = t.projects[entry.key];
          const accent = accents[index % accents.length];
          return (
            <a
              key={entry.key}
              href={entry.href}
              className={`${accent.card} group flex flex-col rounded-xl border border-gray-200 dark:border-[#2a2f3d] bg-gray-50 dark:bg-[#12151d] p-6`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`p-2 rounded-lg border group-hover:scale-110 transition-transform ${accent.icon}`}
                  >
                    <Icon size={18} />
                  </span>
                  <h3 className="font-mono font-semibold tracking-tight group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-gray-300 dark:text-gray-600 mt-1 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
                {project.description}
              </p>

              <p
                className={`font-mono text-xs mt-5 pt-4 border-t border-gray-200 dark:border-[#2a2f3d] ${accent.text}`}
              >
                {project.stack}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
