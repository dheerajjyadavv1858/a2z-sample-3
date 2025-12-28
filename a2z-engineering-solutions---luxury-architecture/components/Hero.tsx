
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with subtle architecture texture/overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 animate-[pulse_10s_ease-in-out_infinite]"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/95 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(44,59,77,0.5)_100%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl space-y-10">
          <div className="inline-flex items-center space-x-3 bg-brand-flame/10 backdrop-blur-md px-5 py-2.5 border border-brand-flame/20 rounded-full reveal opacity-0 translate-y-10 transition-all duration-1000">
            <span className="w-2 h-2 rounded-full bg-brand-flame animate-pulse"></span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-brand-flame font-semibold">
              10+ Years of Engineering Excellence
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-7xl leading-[1.1] uppercase tracking-wide text-brand-palladian reveal opacity-0 translate-y-10 transition-all duration-1000 delay-200">
            Designing <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-palladian to-brand-flame">Spaces</span> That Define Lifestyle
          </h1>

          <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-brand-palladian/60 font-light flex flex-wrap gap-x-6 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-300">
            <span>Interior</span>
            <span className="text-brand-flame/40">/</span>
            <span>Architecture</span>
            <span className="text-brand-flame/40">/</span>
            <span>Construction</span>
            <span className="text-brand-flame/40">/</span>
            <span>Estimation</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 pt-6 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-400">
            <a
              href="#projects"
              className="btn-glow px-12 py-5 bg-brand-flame text-brand-dark font-display text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-500 transform hover:-translate-y-1 hover:shadow-2xl text-center"
            >
              View Our Work
            </a>
            <a
              href="#contact"
              className="px-12 py-5 border border-brand-palladian/30 text-brand-palladian font-display text-[11px] uppercase tracking-[0.3em] hover:bg-brand-palladian hover:text-brand-dark transition-all duration-500 transform hover:-translate-y-1 text-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Decorative side badge */}
      <div className="absolute right-0 bottom-24 hidden lg:flex flex-col items-center rotate-90 origin-right pr-12 opacity-30 group transition-opacity hover:opacity-100 duration-1000">
        <div className="w-24 h-[1px] bg-brand-palladian/30 mr-6 group-hover:w-32 transition-all duration-1000"></div>
        <span className="text-[10px] tracking-architectural uppercase text-brand-palladian whitespace-nowrap">Lucknow • Uttar Pradesh</span>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40 hover:opacity-100 transition-opacity cursor-default">
        <span className="text-[9px] uppercase tracking-[0.4em] text-brand-palladian/60 mb-3">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand-flame to-transparent relative">
          <div className="absolute top-0 left-0 w-full h-1/4 bg-brand-flame animate-[bounce_2s_infinite]"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
