import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hoverEffect = false }) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { scale: 1.02, boxShadow: "0px 10px 40px rgba(139, 92, 246, 0.3)" } : {}}
      transition={{ duration: 0.3 }}
      className={`
        bg-white/5 
        backdrop-blur-xl 
        border border-white/10 
        shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] 
        rounded-2xl 
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;