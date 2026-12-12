"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const command = "whoami";

export default function Terminal() {
  const { t } = useLanguage();
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    let i = 0;
    let outputTimeout: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      i += 1;
      setTyped(command.slice(0, i));
      if (i >= command.length) {
        clearInterval(interval);
        outputTimeout = setTimeout(() => setShowOutput(true), 400);
      }
    }, 150);

    return () => {
      clearInterval(interval);
      clearTimeout(outputTimeout);
    };
  }, []);

  return (
    <div className="w-full max-w-xl mt-10 rounded-xl border border-gray-200 dark:border-[#2a2f3d] bg-gray-50 dark:bg-[#161a23] shadow-lg overflow-hidden text-left">
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 dark:bg-[#1d222e] border-b border-gray-200 dark:border-[#2a2f3d]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-4 font-mono text-xs text-gray-500 dark:text-gray-400">
          anthony@dev: ~
        </span>
      </div>

      <div className="grid-pattern px-5 py-6 font-mono text-sm md:text-base space-y-3">
        <div className="flex items-center">
          <span className="text-gray-400 dark:text-gray-500">anthony@dev</span>
          <span className="text-gray-300 dark:text-gray-600">:</span>
          <span className="text-gray-400 dark:text-gray-500">~</span>
          <span className="mx-2 text-violet-400">$</span>
          <span className="text-gray-900 dark:text-gray-100">{typed}</span>
          {!showOutput && (
            <span className="terminal-caret inline-block w-2 h-[1.2em] bg-cyan-400 ml-0.5 align-middle" />
          )}
        </div>

        {showOutput && (
          <div className="flex items-center gap-2">
            <span className="text-cyan-600 dark:text-cyan-400">→</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              {t.hero.subtitle}
            </span>
            <span className="terminal-caret inline-block w-2 h-[1.2em] bg-cyan-400 ml-1 align-middle" />
          </div>
        )}
      </div>
    </div>
  );
}
