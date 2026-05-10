import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { LiveProjectButton } from '../components/Buttons';
import { useLanguage } from '../LanguageContext';
import project1Image from '../assets/images/regenerated_image_1778259818712.jpg';
import project1Col1_1 from '../assets/images/regenerated_image_1778396349865.png';
import project1Col1_2 from '../assets/images/regenerated_image_1778396347243.jpg';
import project1Col2 from '../assets/images/regenerated_image_1778396330500.png';
import project2Col1_1 from '../assets/images/regenerated_image_1778346890732.png';
import project2Col1_2 from '../assets/images/regenerated_image_1778346899843.jpg';
import project2Col2 from '../assets/images/regenerated_image_1778346882510.jpg';
import project3Col1_1 from '../assets/images/regenerated_image_1778397589611.png';
import project3Col1_2 from '../assets/images/regenerated_image_1778397601221.jpg';
import project3Col2 from '../assets/images/regenerated_image_1778396360756.jpg';
import project4Col1_1 from '../assets/images/regenerated_image_1778398775587.gif';
import project4Col1_2 from '../assets/images/regenerated_image_1778398771597.gif';
import project4Col2 from '../assets/images/regenerated_image_1778398765068.gif';
import project5Col1_1 from '../assets/images/regenerated_image_1778399885515.gif';
import project5Col1_2 from '../assets/images/regenerated_image_1778399889176.gif';
import project5Col2 from '../assets/images/regenerated_image_1778399880128.gif';

const projects = [
  {
    id: "01",
    name: "SMALL HOME APPLIANCES",
    category: "Client",
    images: {
      col1_1: project1Col1_1,
      col1_2: project1Col1_2,
      col2: project1Col2
    }
  },
  {
    id: "02",
    name: "SMALL HOME APPLIANCES",
    category: "Client",
    images: {
      col1_1: project2Col1_1,
      col1_2: project2Col1_2,
      col2: project2Col2
    }
  },
  {
    id: "03",
    name: "SMALL HOME APPLIANCES",
    category: "Client",
    images: {
      col1_1: project3Col1_1,
      col1_2: project3Col1_2,
      col2: project3Col2
    }
  },
  {
    id: "04",
    name: "LARGE APPLIANCES",
    category: "Client",
    images: {
      col1_1: project4Col1_1,
      col1_2: project4Col1_2,
      col2: project4Col2
    }
  },
  {
    id: "05",
    name: "BATHROOM",
    category: "Client",
    images: {
      col1_1: project5Col1_1,
      col1_2: project5Col1_2,
      col2: project5Col2
    }
  }
];

export default function ProjectsSection() {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });
  const { t } = useLanguage();

  return (
    <section 
      ref={container}
      id="projects" 
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative pb-20"
    >
      <div className="pt-20 sm:pt-24 md:pt-32 px-5 sm:px-8 md:px-10">
        <h2 className="hero-heading uppercase text-center mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}>
          {t.projects.title}
        </h2>

        <div className="flex flex-col items-center gap-12 sm:gap-24 md:gap-32">
          {projects.map((project, i) => {
            return (
              <ProjectCard 
                key={project.id} 
                index={i} 
                project={project} 
                progress={scrollYProgress} 
                range={[i * (1 / projects.length), 1]} 
                targetScale={1 - (projects.length - 1 - i) * 0.04}
                translations={t}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ index, project, progress, range, targetScale, translations }: any) {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);
  
  const category = project.category === "Client" ? translations.projects.categories.client : translations.projects.categories.personal;

  return (
    <div ref={container} className="h-[85vh] sticky top-20 sm:top-24 md:top-32 flex items-center justify-center w-full max-w-7xl">
      <motion.div 
        style={{ 
          scale,
          top: `calc(-2vh + ${index * 28}px)`
        }}
        className="relative w-full h-[75vh] sm:h-[80vh] bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] p-4 sm:p-6 md:p-8 flex flex-col gap-6 overflow-hidden"
      >
        {/* Top Row */}
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-4 sm:gap-8 overflow-hidden">
            <span className="font-black text-[#D7E2EA] leading-none" style={{ fontSize: 'clamp(2rem, 8vw, 100px)' }}>
              {project.id}
            </span>
            <div className="flex flex-col justify-center">
              <span className="text-[#D7E2EA] opacity-60 uppercase tracking-widest text-[10px] sm:text-xs">
                {category}
              </span>
              <h3 className="text-[#D7E2EA] font-medium uppercase text-sm sm:text-xl md:text-3xl lg:text-4xl truncate max-w-[150px] sm:max-w-none">
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton label={translations.projects.live} />
        </div>

        {/* Bottom Row - Image Grid */}
        <div className="flex-1 min-h-0 flex gap-3 sm:gap-5 pb-2">
          {/* Left Column stack */}
          <div className="w-[40%] flex flex-col gap-3 sm:gap-5">
            <img 
              src={project.images.col1_1} 
              alt={project.name}
              className="w-full h-[40%] object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px]"
            />
            <img 
              src={project.images.col1_2} 
              alt={project.name}
              className="w-full flex-1 object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px]"
            />
          </div>
          {/* Right Column tall */}
          <div className="w-[60%] h-full">
            <img 
              src={project.images.col2} 
              alt={project.name}
              className="w-full h-full object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
