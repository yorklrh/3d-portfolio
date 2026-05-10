import { motion } from 'motion/react';
import { ContactButton } from '../components/Buttons';
import Magnet from '../components/Magnet';
import FadeIn from '../components/FadeIn';
import { useLanguage } from '../LanguageContext';
import heroPortrait from '../assets/images/regenerated_image_1778407810327.png';

export default function HeroSection() {
  const { t, language, setLanguage } = useLanguage();

  const navLinks = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.price, href: "#price" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];
  return (
    <section id="hero" className="relative h-screen flex flex-col overflow-hidden px-6 md:px-10 bg-[#0C0C0C]">
      {/* Background Decorative Elements */}
      <img 
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" 
        className="absolute top-[10%] left-[4%] w-32 md:w-48 opacity-40 float-slow pointer-events-none z-0" 
        style={{ animationDelay: '0s' }} 
        alt="" 
      />
      <img 
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" 
        className="absolute top-[8%] right-[4%] w-32 md:w-48 opacity-40 float-slow pointer-events-none z-0" 
        style={{ animationDelay: '1s' }} 
        alt="" 
      />
      <img 
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" 
        className="absolute bottom-[15%] left-[8%] w-24 md:w-40 opacity-30 float-slow pointer-events-none z-0" 
        style={{ animationDelay: '2s' }} 
        alt="" 
      />

      {/* Navbar */}
      <FadeIn y={-20} className="w-full pt-6 md:pt-8 flex justify-between items-center z-50">
        <div className="flex w-full justify-between items-center">
          <div className="text-xl font-black uppercase tracking-tighter text-white">York &mdash; 3D</div>
          <div className="flex gap-6 sm:gap-12 items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#D7E2EA] font-medium uppercase tracking-[0.2em] text-[10px] sm:text-xs md:text-sm hover:opacity-70 transition-opacity duration-200"
              >
                {link.label}
              </a>
            ))}

            {/* Language Switcher */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
              className="px-3 py-1 glass-pill rounded-full text-[10px] uppercase font-medium tracking-widest hover:bg-white/10 transition-colors"
            >
              {language === 'en' ? '中文' : 'EN'}
            </button>
          </div>
        </div>
      </FadeIn>

      {/* Hero Heading */}
      <div className="relative flex-1 flex flex-col items-center justify-center -mt-12">
        <div className="overflow-hidden w-full text-center">
          <FadeIn y={40} delay={0.15}>
            <h1 className="hero-heading text-[11vw] md:text-[17.5vw] uppercase whitespace-nowrap select-none">
              {t.hero.heading}
            </h1>
          </FadeIn>
        </div>

        {/* Hero Portrait */}
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 z-20 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]">
          <FadeIn delay={0.6} y={30}>
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <img
                src={heroPortrait}
                alt="York Portrait"
                className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] select-none pointer-events-none"
              />
            </Magnet>
          </FadeIn>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-end pb-7 sm:pb-8 md:pb-10 w-full z-30 gap-6">
        <FadeIn delay={0.35} y={20} className="w-full md:max-w-[280px] text-center md:text-left">
          <p className="text-[#D7E2EA] font-light uppercase tracking-widest leading-tight text-sm md:text-[1rem]">
            {t.hero.description}
          </p>
        </FadeIn>

        <FadeIn delay={0.45} y={20} className="hidden lg:flex gap-3 mb-1">
          {t.hero.tags.map((tag: string) => (
            <span key={tag} className="px-4 py-1.5 glass-pill rounded-full text-[10px] uppercase font-medium tracking-widest">
              {tag}
            </span>
          ))}
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton label={t.hero.contact} />
        </FadeIn>
      </div>

      {/* Section Indicator Overlay */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-4 items-center z-40">
        <div className="w-1 h-12 bg-white rounded-full"></div>
        <div className="w-1 h-1 bg-white/20 rounded-full"></div>
        <div className="w-1 h-1 bg-white/20 rounded-full"></div>
        <div className="w-1 h-1 bg-white/20 rounded-full"></div>
        <div className="[writing-mode:vertical-lr] text-[10px] uppercase tracking-widest opacity-40 mt-4">Scroll to Explore</div>
      </div>
    </section>
  );
}
