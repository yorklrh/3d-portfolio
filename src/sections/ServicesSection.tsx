import FadeIn from '../components/FadeIn';
import { useLanguage } from '../LanguageContext';

export default function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="price" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h2 className="text-[#0C0C0C] font-black uppercase mb-16 sm:mb-20 md:mb-28 text-center" style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}>
          {t.services.title}
        </h2>

        <div className="w-full max-w-5xl">
          {t.services.items.map((service: any, i: number) => (
            <FadeIn 
              key={service.id} 
              delay={i * 0.1}
              as="div"
              className="flex items-center gap-6 md:gap-10 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)] last:border-b-0"
            >
              <div className="flex-shrink-0">
                <span className="font-black text-[#0C0C0C]" style={{ fontSize: 'clamp(2.2rem, 8vw, 120px)' }}>
                  {service.id}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-medium uppercase text-[#0C0C0C]" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {service.name}
                </h3>
                <p className="text-[#0C0C0C] font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
