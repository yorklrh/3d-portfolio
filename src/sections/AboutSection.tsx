import { ContactButton } from '../components/Buttons';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import { useLanguage } from '../LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C]">
      {/* Decorative Images */}
      <FadeIn delay={0.1} x={-80} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0">
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" 
          alt="Moon icon" 
          className="w-[120px] sm:w-[160px] md:w-[210px]"
        />
      </FadeIn>
      
      <FadeIn delay={0.25} x={-80} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0">
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" 
          alt="3D object" 
          className="w-[100px] sm:w-[140px] md:w-[180px]"
        />
      </FadeIn>

      <FadeIn delay={0.15} x={80} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0">
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" 
          alt="Lego icon" 
          className="w-[120px] sm:w-[160px] md:w-[210px]"
        />
      </FadeIn>

      <FadeIn delay={0.3} x={80} duration={0.9} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0">
        <img 
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" 
          alt="3D group" 
          className="w-[130px] sm:w-[170px] md:w-[220px]"
        />
      </FadeIn>

      <div className="flex flex-col items-center text-center max-w-4xl z-10">
        <FadeIn y={40}>
          <h2 className="hero-heading uppercase leading-none tracking-tight mb-10 sm:mb-14 md:mb-16" style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}>
            {t.about.title}
          </h2>
        </FadeIn>

        <div className="mb-16 sm:mb-20 md:mb-24">
          <AnimatedText 
            text={t.about.text}
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px] mx-auto"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn y={20} delay={0.4}>
          <ContactButton label={t.about.contact} />
        </FadeIn>
      </div>
    </section>
  );
}

// Fixed style warning by moving it to the element or CSS.
// AnimatedText component already uses clamp internally for style if needed.
// Wait, AnimatedText props were text and className. I should add style or just use it in div.
