
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-8" }) => {
  return (
    <div className={`flex items-center gap-3 group cursor-pointer ${className}`}>
      <div className="relative w-12 h-12 border border-brand-palladian flex items-center justify-center overflow-hidden transition-all duration-700 group-hover:border-brand-flame group-hover:shadow-[0_0_15px_rgba(255,177,98,0.3)]">
        <span className="font-display font-bold text-base text-brand-palladian group-hover:text-brand-flame transition-colors duration-500">A2Z</span>
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-flame opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand-flame opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
      </div>
      <div className="hidden sm:block">
        <h1 className="font-display text-sm tracking-[0.2em] uppercase text-brand-palladian whitespace-nowrap group-hover:text-brand-flame transition-colors duration-500">
          A2Z Engineering
        </h1>
        <p className="text-[9px] tracking-[0.4em] uppercase text-brand-flame font-medium">Solutions</p>
      </div>
    </div>
  );
};

export default Logo;
