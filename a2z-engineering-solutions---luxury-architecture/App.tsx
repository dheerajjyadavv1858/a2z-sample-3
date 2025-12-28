
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionTitle from './components/SectionTitle';
import Logo from './components/Logo';
import { SERVICES, PROJECTS, STRENGTH_POINTS, TESTIMONIALS, PROCESS_STEPS, NAV_LINKS, SOCIAL_LINKS } from './constants';

const App: React.FC = () => {
  const [filter, setFilter] = useState('All');
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category.includes(filter) || p.category === filter);

  const categories = ['All', 'Interior', 'Exterior', 'Construction'];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10', 'translate-x-20', '-translate-x-20');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);

  return (
    <main className="bg-brand-dark min-h-screen font-sans">
      <Navbar />
      <Hero />

      {/* Cinematic About Section */}
      <section id="about" className="relative min-h-screen bg-brand-oatmeal overflow-hidden flex items-center py-24 lg:py-0">
        <div className="w-full flex flex-col lg:flex-row min-h-screen">
          <div className="w-full lg:w-1/2 flex items-center px-8 lg:px-24 py-16 lg:py-32">
            <div className="max-w-xl space-y-12 reveal opacity-0 -translate-x-20 transition-all duration-1000">
              <div className="space-y-4">
                <p className="text-brand-truffle text-xs uppercase tracking-[0.4em] font-semibold">
                  A2Z Engineering Solutions
                </p>
                <div className="relative inline-block group">
                  <h2 className="font-display text-4xl lg:text-5xl uppercase tracking-wider text-brand-dark leading-tight">
                    Building Trust Through <br /> Design & Engineering
                  </h2>
                  <div className="absolute -bottom-4 left-0 h-1 bg-brand-flame transition-all duration-1000 w-0 group-hover:w-full"></div>
                </div>
              </div>
              <h4 className="text-brand-truffle/80 text-lg lg:text-xl font-medium tracking-tight leading-relaxed italic">
                10+ Years of Experience in Interior, Architecture & Construction Excellence
              </h4>
              <div className="space-y-6 text-brand-dark/70 font-sans text-lg leading-relaxed font-light">
                <p>
                  A2Z Engineering Solutions is a trusted name in interior design, architectural planning, construction execution, and estimation services. 
                </p>
                <p>
                  With over a decade of hands-on experience, we transform ideas into functional, elegant, and lasting spaces. Every project reflects precision, creativity, and engineering excellence.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-6">
                {[
                  { icon: '🏆', title: '10+ Years', sub: 'Experience' },
                  { icon: '🤝', title: 'Professional', sub: 'Team' },
                  { icon: '💎', title: 'Quality', sub: 'Assurance' },
                  { icon: '⏱️', title: 'Timely', sub: 'Delivery' }
                ].map((card, i) => (
                  <div 
                    key={card.title} 
                    className="reveal opacity-0 translate-y-10 transition-all duration-700 bg-brand-palladian p-6 shadow-sm border-b-2 border-transparent hover:border-brand-truffle hover:-translate-y-2 transition-transform cursor-default"
                    style={{ transitionDelay: `${i * 150}ms` }}
                  >
                    <div className="text-2xl mb-3">{card.icon}</div>
                    <h5 className="font-display text-sm uppercase tracking-widest text-brand-dark mb-1">{card.title}</h5>
                    <p className="text-[10px] uppercase tracking-architectural text-brand-truffle font-bold">{card.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative min-h-[500px] lg:min-h-screen reveal opacity-0 translate-x-20 transition-all duration-1000 delay-300">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-dark to-brand-abyssal"></div>
            <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-20">
              <div className="relative w-full h-full">
                <div className="absolute inset-0 shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-1000">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" alt="Corporate Architecture" className="w-full h-full object-cover opacity-60 mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="absolute -top-12 -left-12 w-1/2 aspect-square bg-brand-truffle p-1 shadow-2xl hidden lg:block transform -rotate-3 hover:rotate-0 transition-transform duration-700">
                  <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800" alt="Interior Detail" className="w-full h-full object-cover" />
                </div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 rotate-90 origin-center text-brand-palladian/20 font-display text-4xl lg:text-7xl uppercase tracking-[0.5em] whitespace-nowrap pointer-events-none">
                  A2Z SOLUTIONS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Services Section */}
      <section id="services" className="py-32 px-6 bg-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="font-display text-brand-palladian text-4xl md:text-5xl uppercase tracking-wider mb-4">
              Our Expertise
            </h2>
            <p className="text-brand-flame text-xs uppercase tracking-[0.4em] font-medium mb-12">
              End-to-End Solutions in Design & Construction
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {SERVICES.map((service, index) => (
              <div key={service.id} className="group relative bg-brand-abyssal p-8 lg:p-12 rounded-[2.5rem] shadow-2xl border-2 border-transparent hover:border-brand-flame service-card-gradient transition-all duration-500 hover:-translate-y-2 reveal opacity-0 translate-y-10" style={{ transitionDelay: `${index * 150}ms` }}>
                <div className="mb-8 transform transition-transform duration-500 group-hover:scale-110">
                  <svg className="w-12 h-12 text-brand-flame" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={service.image} />
                  </svg>
                </div>
                <div className="space-y-4">
                  <h3 className="font-display text-xl uppercase tracking-widest text-brand-palladian">{service.title}</h3>
                  <div className="w-12 h-[2px] bg-brand-flame"></div>
                  <p className="text-brand-palladian/70 font-light leading-relaxed max-w-sm">{service.description}</p>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                  <div className="grid grid-cols-3 grid-rows-3 gap-2 w-12 h-12">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="bg-brand-palladian"></div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section id="process" className="py-32 bg-brand-palladian overflow-hidden px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 reveal opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="font-display text-brand-dark text-4xl md:text-5xl uppercase tracking-wider mb-4">Our Process</h2>
            <p className="text-brand-truffle text-xs uppercase tracking-[0.4em] font-medium">From Concept to Completion</p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-[1px] bg-brand-truffle/20 z-0"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10">
              {PROCESS_STEPS.map((step, index) => (
                <div 
                  key={index} 
                  className="group flex flex-col items-center text-center reveal opacity-0 translate-y-10 transition-all duration-700"
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="relative mb-8">
                    <div className="absolute -top-6 -left-6 font-display text-6xl text-brand-dark/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      {step.number}
                    </div>
                    <div className="w-20 h-20 rounded-full bg-brand-oatmeal/30 flex items-center justify-center text-brand-truffle border border-brand-truffle/10 group-hover:bg-brand-flame group-hover:text-brand-dark group-hover:border-brand-flame transition-all duration-500 shadow-xl group-hover:shadow-brand-flame/20 relative z-10">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={step.icon} />
                      </svg>
                    </div>
                  </div>
                  <h3 className="font-display text-sm uppercase tracking-widest text-brand-dark mb-4 group-hover:text-brand-truffle transition-colors">{step.title}</h3>
                  <div className="w-8 h-[1px] bg-brand-truffle/40 mb-4 group-hover:w-16 transition-all duration-500"></div>
                  <p className="text-xs text-brand-dark/60 leading-relaxed max-w-[200px]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Featured Projects Section */}
      <section id="projects" className="py-32 bg-brand-abyssal overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16 reveal opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="font-display text-brand-palladian text-4xl md:text-5xl uppercase tracking-wider mb-4">Featured Projects</h2>
            <p className="text-brand-flame text-xs uppercase tracking-[0.4em] font-medium">Crafted Spaces. Timeless Design.</p>
          </div>
          <div className="flex justify-center flex-wrap gap-8 mb-16 reveal opacity-0 translate-y-10 transition-all duration-1000">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)} className={`text-[10px] uppercase tracking-[0.3em] font-display transition-all duration-300 relative pb-2 ${filter === cat ? 'text-brand-flame' : 'text-brand-palladian/40 hover:text-brand-palladian'}`}>
                {cat}
                {filter === cat && <div className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-flame animate-[underline-grow_0.5s_ease-out_forwards]"></div>}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="group relative aspect-[4/5] overflow-hidden reveal opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: `${index * 100}ms` }}>
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-abyssal via-brand-abyssal/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand-flame mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">{project.category}</p>
                  <div className="relative inline-block">
                    <h3 className="font-display text-lg uppercase tracking-widest text-brand-palladian">{project.title}</h3>
                    <div className="absolute -bottom-2 left-0 w-0 h-[1px] bg-brand-flame group-hover:w-full transition-all duration-700 delay-200"></div>
                  </div>
                </div>
                <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-brand-palladian/20 group-hover:border-brand-flame transition-colors duration-500 opacity-0 group-hover:opacity-100"></div>
              </div>
            ))}
          </div>
          <div className="flex justify-center reveal opacity-0 translate-y-10 transition-all duration-1000">
            <button className="btn-glow px-12 py-5 bg-brand-flame text-brand-dark font-display text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-300 transform hover:-translate-y-1 active:scale-95 shadow-xl">View All Projects</button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-32 bg-brand-palladian overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="reveal opacity-0 -translate-x-20 transition-all duration-1000 flex flex-col justify-center">
              <p className="text-brand-truffle text-xs uppercase tracking-[0.4em] font-semibold mb-6">Experience. Quality. Commitment.</p>
              <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider text-brand-dark leading-tight mb-8">
                Why Clients Trust <br /> A2Z Engineering <br /> Solutions
              </h2>
              <div className="relative w-full h-[500px] hidden lg:block opacity-10">
                <svg viewBox="0 0 100 100" className="w-full h-full text-brand-dark stroke-current fill-none">
                  <path d="M10 90 L10 10 L90 10 L90 90 Z M10 50 L90 50 M50 10 L50 90" strokeWidth="0.5" />
                  <circle cx="50" cy="50" r="30" strokeWidth="0.2" />
                </svg>
              </div>
            </div>
            <div className="space-y-6">
              {STRENGTH_POINTS.map((point, index) => (
                <div key={index} className="group flex items-center gap-6 p-8 bg-brand-oatmeal/40 rounded-[2rem] border border-transparent hover:border-brand-truffle/20 hover:bg-brand-oatmeal transition-all duration-500 hover:shadow-2xl reveal opacity-0 translate-x-20" style={{ transitionDelay: `${index * 150}ms` }}>
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-brand-palladian flex items-center justify-center text-brand-truffle group-hover:text-brand-flame transition-colors duration-500 shadow-inner">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={point.icon} />
                    </svg>
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-display text-sm uppercase tracking-widest text-brand-dark mb-2">{point.title}</h4>
                    <p className="text-xs text-brand-dark/60 leading-relaxed font-light">{point.description}</p>
                    <div className="mt-4 h-[1px] w-0 bg-brand-truffle group-hover:w-full transition-all duration-700"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Client Testimonials Section */}
      <section id="testimonials" className="py-32 px-6 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(#EEE9DF 1px, transparent 1px), linear-gradient(90deg, #EEE9DF 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 reveal opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="font-display text-brand-palladian text-4xl md:text-5xl uppercase tracking-wider mb-4">What Our Clients Say</h2>
            <p className="text-brand-flame text-xs uppercase tracking-[0.4em] font-medium">Trusted by Homeowners & Businesses for Over 10 Years</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <div key={index} className="group relative bg-brand-abyssal p-10 rounded-[2rem] border border-brand-palladian/5 hover:border-brand-flame/30 hover:-translate-y-2 transition-all duration-500 shadow-2xl reveal opacity-0 translate-y-10" style={{ transitionDelay: `${index * 200}ms` }}>
                <div className="absolute top-8 right-8 text-brand-palladian/5 text-8xl font-serif select-none">&ldquo;</div>
                <div className="relative z-10 space-y-8">
                  <div className="w-12 h-[2px] bg-brand-flame"></div>
                  <p className="text-brand-palladian font-light leading-relaxed text-lg italic opacity-90">&ldquo;{t.quote}&rdquo;</p>
                  <div className="pt-6 border-t border-brand-palladian/10">
                    <h4 className="font-display text-sm uppercase tracking-widest text-brand-palladian group-hover:text-brand-flame transition-colors">{t.name}</h4>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] uppercase tracking-architectural text-brand-flame/80">{t.project}</span>
                      <span className="text-brand-palladian/20 text-xs">•</span>
                      <span className="text-[10px] uppercase tracking-architectural text-brand-palladian/40">{t.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion-Focused Premium Contact Section */}
      <section id="contact" className="py-32 bg-brand-abyssal relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-flame/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-truffle/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 mb-16">
            <h2 className="font-display text-brand-palladian text-4xl md:text-6xl uppercase tracking-wider mb-6 leading-tight">
              Let’s Build Something <br /> <span className="text-brand-flame">Exceptional</span>
            </h2>
            <p className="text-brand-palladian/60 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
              Talk to Our Experts in Interior, Architecture & Construction
            </p>
          </div>

          <div className="flex flex-col items-center gap-12 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-200">
            <a 
              href="tel:+919454452770"
              className="animate-pulse-soft group relative inline-flex items-center gap-4 bg-brand-flame text-brand-abyssal px-8 md:px-12 py-5 rounded-full font-display text-sm md:text-lg font-bold uppercase tracking-[0.2em] transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,177,98,0.4)]"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call Now: +91 94544 52770
            </a>

            <div className="w-full h-px bg-brand-palladian/10 max-w-xs"></div>

            <div className="w-full max-w-2xl bg-brand-dark/30 p-8 md:p-12 rounded-[2rem] border border-brand-palladian/5 shadow-2xl backdrop-blur-sm">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-left">
                    <label className="block text-[10px] uppercase tracking-widest text-brand-palladian/40 mb-2 ml-1">Full Name</label>
                    <input type="text" className="w-full bg-brand-abyssal/50 border border-brand-palladian/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-flame transition-all text-brand-palladian placeholder:text-brand-palladian/20" placeholder="Enter your name" />
                  </div>
                  <div className="text-left">
                    <label className="block text-[10px] uppercase tracking-widest text-brand-palladian/40 mb-2 ml-1">Phone Number</label>
                    <input type="tel" className="w-full bg-brand-abyssal/50 border border-brand-palladian/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-flame transition-all text-brand-palladian placeholder:text-brand-palladian/20" placeholder="Contact number" />
                  </div>
                </div>
                <div className="text-left">
                  <label className="block text-[10px] uppercase tracking-widest text-brand-palladian/40 mb-2 ml-1">Project Type</label>
                  <select className="w-full bg-brand-abyssal/50 border border-brand-palladian/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-flame transition-all text-brand-palladian appearance-none cursor-pointer">
                    <option className="bg-brand-abyssal">Interior Design</option>
                    <option className="bg-brand-abyssal">Architecture & Exterior</option>
                    <option className="bg-brand-abyssal">Commercial Construction</option>
                    <option className="bg-brand-abyssal">Budget Estimation</option>
                  </select>
                </div>
                <button className="w-full py-5 bg-brand-palladian text-brand-dark font-display text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-brand-flame transition-all duration-500 transform hover:-translate-y-1 active:scale-[0.98]">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-brand-abyssal pt-24 pb-12 px-6 border-t border-brand-palladian/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 reveal opacity-0 translate-y-10 transition-all duration-1000">
          {/* Column 1: Brand */}
          <div className="space-y-8">
            <Logo />
            <p className="text-brand-palladian/60 text-sm font-light leading-relaxed max-w-xs">
              Designing Timeless Spaces with Engineering Excellence.
            </p>
            <div className="inline-flex items-center gap-3 px-4 py-2 border border-brand-flame/20 rounded-lg">
              <span className="text-brand-flame font-display text-xs">10+</span>
              <span className="text-[10px] uppercase tracking-widest text-brand-palladian/60">Years of Legacy</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-8">
            <h4 className="font-display text-xs uppercase tracking-[0.4em] text-brand-flame">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="text-sm text-brand-palladian/60 hover:text-brand-flame transition-all duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-px bg-brand-flame transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-8">
            <h4 className="font-display text-xs uppercase tracking-[0.4em] text-brand-flame">Contact Details</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <svg className="w-5 h-5 text-brand-flame flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-brand-palladian/40">Phone</p>
                  <a href="tel:+919454452770" className="text-brand-palladian text-sm hover:text-brand-flame transition-colors font-light tracking-wide">+91 94544 52770</a>
                </div>
              </div>
              <div className="flex gap-4">
                <svg className="w-5 h-5 text-brand-flame flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-brand-palladian/40">Studio Location</p>
                  <p className="text-brand-palladian text-sm font-light tracking-wide">Lucknow, Uttar Pradesh, India</p>
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                {SOCIAL_LINKS.map(social => (
                  <a 
                    key={social.label} 
                    href={social.href} 
                    className="w-10 h-10 rounded-full border border-brand-palladian/10 flex items-center justify-center text-brand-palladian/60 hover:text-brand-flame hover:border-brand-flame transition-all duration-300"
                    title={social.label}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-brand-palladian/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-brand-palladian/40 text-center md:text-left">
            © 2025 A2Z Engineering Solutions. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-[0.3em] text-brand-palladian/40 hover:text-brand-flame transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.3em] text-brand-palladian/40 hover:text-brand-flame transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default App;
