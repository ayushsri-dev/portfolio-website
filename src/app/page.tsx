import {
  AboutSection,
  ContactSection,
  HeroSection,
  ProjectsSection,
} from "./sections";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}