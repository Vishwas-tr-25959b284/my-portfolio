import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { Footer } from "@/components/footer";
import { GitHubShowcase } from "@/components/github-showcase";
import { Hero } from "@/components/hero";
import { Navigation } from "@/components/navigation";
import { PersonalSection } from "@/components/personal-section";
import { CertificationsSection } from "@/components/certifications-section";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <CertificationsSection />
        <GitHubShowcase />
        <PersonalSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
