import type { Metadata } from "next";
import PageLayout from "@/components/PageLayout";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects - Anthony Saint Hernández González",
  description: "Proyectos destacados como Desarrollador Full Stack.",
};

export default function WorksPage() {
  return (
    <PageLayout>
      <Projects />
    </PageLayout>
  );
}
