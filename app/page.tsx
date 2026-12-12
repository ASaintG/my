import PageLayout from "@/components/PageLayout";
import Hero from "@/components/Hero";
import Bio from "@/components/Bio";
import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import SocialLinks from "@/components/SocialLinks";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <Bio />
      <Stack />
      <Projects />
      <Timeline />
      <SocialLinks />
    </PageLayout>
  );
}
