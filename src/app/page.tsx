import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import StoneCollection from '@/components/StoneCollection';
import QuarrySection from '@/components/QuarrySection';
import ProcessingSection from '@/components/ProcessingSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExportSection from '@/components/ExportSection';
import QualitySection from '@/components/QualitySection';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex-1">
      <Navigation />
      <Hero />
      <About />
      <StoneCollection />
      <QuarrySection />
      <ProcessingSection />
      <ProjectsSection />
      <ExportSection />
      <QualitySection />
      <ContactForm />
      <Footer />
    </main>
  );
}
