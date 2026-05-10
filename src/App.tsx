/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';

import { LanguageProvider, useLanguage } from './LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <main className="main-wrapper">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      
      <Footer />
      </main>
    </LanguageProvider>
  );
}

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#0C0C0C] py-20 text-center">
      <p className="text-[#D7E2EA] opacity-40 uppercase tracking-widest text-xs">
        {t.footer.builtBy}
      </p>
    </footer>
  );
}
