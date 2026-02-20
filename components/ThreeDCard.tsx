
import React from 'react';

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
}

const ThreeDCard: React.FC<ThreeDCardProps> = ({ children, className = "" }) => {
  return (
    <div className={`group perspective-2000 ${className}`}>
      <div className="relative transition-all duration-1000 ease-[cubic-bezier(0.23, 1, 0.32, 1)] preserve-3d group-hover:[transform:rotateX(5deg)rotateY(-5deg)scale(1.02)] rounded-[3rem] overflow-visible">
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600/0 via-red-600/10 to-red-600/0 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        
        {/* Main Content */}
        <div className="relative z-10 bg-zinc-950 rounded-[3rem] border border-white/5 shadow-4xl group-hover:shadow-[0_50px_100px_-20px_rgba(220,38,38,0.3)] transition-all duration-1000">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ThreeDCard;
