import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-10 text-center font-mono text-xs text-gray-400 dark:text-gray-500">
      <p>{"git commit -m"}</p>
      <p className="mt-1">
        <span className="text-gray-500 dark:text-gray-600">{`"`}</span>
        © {new Date().getFullYear()} {siteConfig.name}
        <span className="text-gray-500 dark:text-gray-600">{`"`}</span>
      </p>
    </footer>
  );
}
