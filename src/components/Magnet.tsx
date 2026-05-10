import { useState, useRef, ReactNode, MouseEvent } from 'react';
import { motion } from 'motion/react';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out"
}: MagnetProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    if (Math.abs(distanceX) < padding && Math.abs(distanceY) < padding) {
      setIsHovering(true);
      setPosition({
        x: distanceX / strength,
        y: distanceY / strength
      });
    } else {
      setIsHovering(false);
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      style={{ willChange: 'transform' }}
    >
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{
          type: "spring",
          damping: 15,
          stiffness: 150,
          mass: 0.1
        }}
        style={{
          transition: isHovering ? activeTransition : inactiveTransition
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
