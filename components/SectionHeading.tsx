export default function SectionHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="font-mono text-sm md:text-base text-cyan-700 dark:text-cyan-400 tracking-widest uppercase mb-8">
      <span className="text-gray-400 dark:text-gray-600">{"// "}</span>
      {children}
    </h2>
  );
}
