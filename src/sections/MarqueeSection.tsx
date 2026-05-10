import { useEffect, useState, useRef } from 'react';
import marqueeImg2 from '../assets/images/regenerated_image_1778260985081.gif';
import marqueeImg2_3 from '../assets/images/regenerated_image_1778340794027.gif';
import marqueeImg2_4 from '../assets/images/regenerated_image_1778345366251.gif';
import marqueeImg2_5 from '../assets/images/regenerated_image_1778345373516.gif';
import marqueeImg1_5 from '../assets/images/regenerated_image_1778391221414.gif';
import marqueeImg1_1 from '../assets/images/regenerated_image_1778391628112.gif';
import marqueeImg1_3 from '../assets/images/regenerated_image_1778402232628.gif';
import marqueeImg1_4 from '../assets/images/regenerated_image_1778402239903.gif';
import marqueeImg2_1 from '../assets/images/regenerated_image_1778407094321.gif';
import marqueeImg2_2 from '../assets/images/regenerated_image_1778410139974.jpg';
import marqueeImg2_6 from '../assets/images/regenerated_image_1778408143559.gif';
import marqueeImg1_6 from '../assets/images/regenerated_image_1778424631867.gif';
import marqueeImg2_7 from '../assets/images/regenerated_image_1778424639293.gif';
import marqueeImg1_7 from '../assets/images/regenerated_image_1778426859396.gif';
import marqueeImg1_8 from '../assets/images/regenerated_image_1778426865346.gif';

const imagesRow1 = [
  marqueeImg1_1,
  marqueeImg2,
  marqueeImg1_3,
  marqueeImg1_4,
  marqueeImg1_5,
  marqueeImg1_6,
  marqueeImg1_7,
  marqueeImg1_8,
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
];

const imagesRow2 = [
  marqueeImg2_1,
  marqueeImg2_2,
  marqueeImg2_3,
  marqueeImg2_4,
  marqueeImg2_5,
  marqueeImg2_6,
  marqueeImg2_7,
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

export default function MarqueeSection() {
  const [offset, setOffset] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const newOffset = (window.scrollY - top + window.innerHeight) * 0.3;
      setOffset(newOffset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tripleRow1 = [...imagesRow1, ...imagesRow1, ...imagesRow1];
  const tripleRow2 = [...imagesRow2, ...imagesRow2, ...imagesRow2];

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div className="flex flex-col gap-3">
        {/* Row 1 */}
        <div 
          className="flex gap-3 whitespace-nowrap"
          style={{ 
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform'
          }}
        >
          {tripleRow1.map((src, i) => (
            <img 
              key={`r1-${i}`}
              src={src}
              alt=""
              loading="lazy"
              className="w-[420px] h-[270px] flex-shrink-0 object-cover rounded-2xl"
            />
          ))}
        </div>

        {/* Row 2 */}
        <div 
          className="flex gap-3 whitespace-nowrap"
          style={{ 
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform'
          }}
        >
          {tripleRow2.map((src, i) => (
            <img 
              key={`r2-${i}`}
              src={src}
              alt=""
              loading="lazy"
              className="w-[420px] h-[270px] flex-shrink-0 object-cover rounded-2xl"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
