
import React from 'react';

interface SectionTitleProps {
  subtitle: string;
  title: string;
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ subtitle, title, light = false }) => {
  return (
    <div className="mb-16">
      <p className={`text-xs uppercase tracking-architectural font-medium mb-4 ${light ? 'text-brand-flame' : 'text-brand-flame'}`}>
        {subtitle}
      </p>
      <div className="relative inline-block">
        <h2 className={`font-display text-3xl md:text-5xl uppercase tracking-wider mb-4 ${light ? 'text-brand-palladian' : 'text-brand-palladian'}`}>
          {title}
        </h2>
        <div className="w-24 h-1 bg-brand-flame/50 group-hover:w-full transition-all duration-700"></div>
      </div>
    </div>
  );
};

export default SectionTitle;
