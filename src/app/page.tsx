'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ParticleBackground from '@/components/ParticleBackground';
import Terminal from '@/components/Terminal';
import ContactForm from '@/components/ContactForm';
import { Language, translations } from '@/lib/i18n';

export default function Home() {
  const [lang, setLang] = useState<Language>('es');
  const [activeFilter, setActiveFilter] = useState<'all' | 'frontend' | 'backend' | 'fullstack'>('all');

  const t = translations[lang];

  // Scroll reveal Intersection Observer
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const rect = entry.target.getBoundingClientRect();
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            entry.target.classList.remove('exit-top', 'exit-bottom');
          } else {
            entry.target.classList.remove('active');
            if (rect.top < 0) {
              entry.target.classList.add('exit-top');
              entry.target.classList.remove('exit-bottom');
            } else {
              entry.target.classList.add('exit-bottom');
              entry.target.classList.remove('exit-top');
            }
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -10px 0px'
      }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang, activeFilter]); // Re-observe when translations or filters change

  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProjects = t.projects.items.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <ParticleBackground />

        {/* Decorative subtle ambient glows */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary-500/10 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 z-10 py-12">
          {/* Hero Left: Copy & Main pitch */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-4 py-1.5 rounded-full max-w-full mb-6 float-animation">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0"></span>
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">{t.hero.badge}</span>
            </div>

            {/* Main Title / Hook */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight text-slate-900 dark:text-white">
              {t.hero.titlePre} <span className="bg-gradient-to-r from-primary-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent">{t.hero.titlePost}</span>
            </h1>

            {/* Professional Introduction / Pitch */}
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed">
              {t.hero.desc}
            </p>

            {/* Action Button Cluster */}
            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={() => handleScrollTo('contact')}
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                {t.hero.ctaTalk}
              </button>
              <button
                onClick={() => handleScrollTo('experience')}
                className="px-8 py-4 bg-slate-200 text-slate-800 border border-slate-300 font-bold rounded-xl transition-all duration-300 flex items-center space-x-2 hover:bg-slate-300 dark:bg-slate-800/60 dark:text-white dark:border-slate-700/50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <span>{t.hero.ctaView}</span>
                <i className="fas fa-briefcase text-sm"></i>
              </button>
            </div>

            {/* Social Bar/Counters */}
            <div className="flex items-center space-x-6 py-4 border-t border-slate-200 dark:border-slate-800/60 max-w-md">
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/in/pedro-manuel-silva-fernandez-580aab19a" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary-500 dark:text-slate-400 dark:hover:text-primary-500 transition-colors text-xl" title="LinkedIn"><i className="fab fa-linkedin"></i></a>
                <a href="https://wa.me/34696053801" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-500 dark:text-slate-400 dark:hover:text-emerald-500 transition-colors text-xl" title="WhatsApp"><i className="fab fa-whatsapp"></i></a>
                <a href="mailto:manuelsilvafernandez490@gmail.com" className="text-slate-500 hover:text-primary-500 dark:text-slate-400 dark:hover:text-primary-500 transition-colors text-xl" title="Correo"><i className="fas fa-envelope"></i></a>
              </div>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-800"></div>
              <p className="text-xs text-slate-500 dark:text-slate-500 tracking-wider font-semibold uppercase">{t.hero.subtitle}</p>
            </div>
          </div>

          {/* Hero Right: Dynamic Interactive Terminal Simulation */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <Terminal lang={lang} />
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* About Image/Graphic (Reveal Left) */}
            <div className="reveal-element reveal-left relative flex justify-center lg:justify-start">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 p-1 group">
                <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[22px] overflow-hidden flex flex-col justify-center items-center p-6 text-center relative">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  
                  {/* Avatar Placeholder */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-primary-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-3xl sm:text-4xl mb-6 shadow-xl relative group-hover:scale-110 transition-transform duration-500">
                    <i className="fas fa-user-tie"></i>
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 w-5 h-5 rounded-full border-4 border-white dark:border-slate-950"></span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{t.about.cardTitle}</h3>
                  <p className="text-primary-500 font-semibold text-sm mb-4 uppercase tracking-wider">Full Stack Developer</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                    {t.about.cardDesc}
                  </p>
                </div>
              </div>
            </div>

            {/* About Text/Bio (Reveal Right) */}
            <div className="reveal-element reveal-right flex flex-col justify-center text-left">
              <span className="text-primary-500 font-bold text-sm tracking-widest uppercase mb-3">{t.about.tag}</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                {t.about.titlePre} <span className="text-primary-500">{t.about.titlePost}</span>{t.about.titleMid}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {t.about.desc1}
              </p>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                {t.about.desc2}
              </p>

              {/* Core Perks Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <span className="p-2 bg-primary-500/10 text-primary-500 rounded-lg mt-1"><i className="fas fa-bolt"></i></span>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">{t.about.perk1Title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t.about.perk1Desc}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg mt-1"><i className="fas fa-shield-halved"></i></span>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">{t.about.perk2Title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t.about.perk2Desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-element">
            <span className="text-primary-500 font-bold text-sm tracking-widest uppercase mb-3 block">{t.skills.tag}</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
              {t.skills.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              {t.skills.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {t.skills.categories.map((category, idx) => (
              <div
                key={idx}
                className={`reveal-element bg-white border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800/80 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-xl text-left ${
                  idx === 0
                    ? 'reveal-left'
                    : idx === t.skills.categories.length - 1
                    ? 'reveal-right'
                    : ''
                }`}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <span className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${category.iconBg}`}>
                    <i className={category.icon}></i>
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{category.title}</h3>
                </div>
                <ul className="space-y-4">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-slate-700 dark:text-slate-300">{item.name}</span>
                        <span className={`${category.textColor} font-semibold`}>{item.level}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${category.progressBg}`}
                          style={{ width: item.level }}
                        ></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {false && (
      <section id="projects" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-element">
            <span className="text-primary-500 font-bold text-sm tracking-widest uppercase mb-3 block">{t.projects.tag}</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
              {t.projects.title}
            </h2>
            <p className="text-slate-655 dark:text-slate-400">
              {t.projects.desc}
            </p>

            {/* Project Filters */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {(['all', 'frontend', 'backend', 'fullstack'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm cursor-pointer ${
                    activeFilter === filter
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {t.projects.filters[filter]}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[350px]">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="reveal-element bg-white border border-slate-200 dark:bg-slate-900/80 dark:border-slate-800/80 rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 group shadow-lg text-left"
              >
                <div className="h-48 overflow-hidden relative">
                  {/* Category Styled Canvas Header */}
                  <div
                    className={`w-full h-full bg-gradient-to-br ${
                      project.category === 'fullstack'
                        ? 'from-purple-900 to-indigo-950'
                        : project.category === 'frontend'
                        ? 'from-cyan-900 to-blue-950'
                        : 'from-emerald-950 to-teal-900'
                    } flex items-center justify-center text-white relative`}
                  >
                    <i
                      className={`fas ${
                        project.category === 'fullstack'
                          ? 'fa-shopping-cart'
                          : project.category === 'frontend'
                          ? 'fa-chart-line'
                          : 'fa-network-wired'
                      } text-5xl opacity-40 group-hover:scale-110 transition-transform duration-500`}
                    ></i>
                    <span className="absolute top-4 right-4 bg-primary-500 text-white font-bold text-xs px-2.5 py-1 rounded-full uppercase">
                      {project.tag}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                    {project.desc}
                  </p>
                  
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((techItem: string) => (
                      <span
                        key={techItem}
                        className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <a href={project.codeLink} className="text-sm font-bold text-primary-500 hover:underline">
                      {project.codeText} <i className="fab fa-github ml-1"></i>
                    </a>
                    <a href={project.demoLink} className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary-500 flex items-center">
                      {project.demoText} <i className="fas fa-external-link-alt ml-1.5 text-xs"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Experience & Education Section */}
      <section id="experience" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-element">
            <span className="text-primary-500 font-bold text-sm tracking-widest uppercase mb-3 block">{t.experience.tag}</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
              {lang === 'es' ? 'Trayectoria Profesional' : lang === 'ca' ? 'Trajectòria Professional' : 'Career Pathway'}
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              {t.experience.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Column 1: Experience */}
            <div className="space-y-8 text-left">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center">
                <i className="fas fa-briefcase text-primary-500 mr-3"></i>
                {lang === 'es' ? 'Experiencia Laboral' : lang === 'ca' ? 'Experiència Laboral' : 'Work Experience'}
              </h3>
              <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 space-y-10">
                {t.experience.items.map((item, idx) => (
                  <div key={idx} className="reveal-element relative">
                    <span className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full ring-4 ring-slate-50 dark:ring-darkBg bg-primary-500"></span>
                    <span className="text-xs font-bold tracking-wider uppercase text-primary-500">{item.date}</span>
                    <h4 className="text-lg font-bold mt-1 text-slate-900 dark:text-white">{item.role}</h4>
                    <p className="text-sm font-semibold text-slate-550 dark:text-slate-400">{item.company}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Education & Certifications */}
            <div className="space-y-12 text-left">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center">
                  <i className="fas fa-graduation-cap text-indigo-500 mr-3"></i>
                  {lang === 'es' ? 'Educación' : lang === 'ca' ? 'Educació' : 'Education'}
                </h3>
                <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 space-y-10">
                  {t.education.items.map((item, idx) => (
                    <div key={idx} className="reveal-element relative">
                      <span className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full ring-4 ring-slate-50 dark:ring-darkBg bg-indigo-500"></span>
                      <span className="text-xs font-bold tracking-wider uppercase text-indigo-500">{item.date}</span>
                      <h4 className="text-lg font-bold mt-1 text-slate-900 dark:text-white">{item.title}</h4>
                      <p className="text-sm font-semibold text-slate-550 dark:text-slate-400">{item.institution}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications Sub-block */}
              <div className="pt-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                  <i className="fas fa-certificate text-emerald-500 mr-3"></i>
                  {lang === 'es' ? 'Licencias y Certificaciones' : lang === 'ca' ? 'Llicències i Certificacions' : 'Licenses & Certifications'}
                </h3>
                <div className="space-y-4">
                  {t.certifications.items.map((item, idx) => (
                    <div key={idx} className="reveal-element bg-white border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800/80 p-5 rounded-2xl flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <span className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                        <i className="fas fa-award"></i>
                      </span>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{item.issuer}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 flex items-center">
                          <i className="far fa-calendar-alt mr-1.5"></i>
                          {lang === 'es' ? 'Expedición: ' : lang === 'ca' ? 'Expedició: ' : 'Issued: '} {item.date}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center">
                          <i className="fas fa-key mr-1.5"></i>
                          ID: {item.credentialId}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Contact info deck (Reveal Left) */}
            <div className="lg:col-span-5 reveal-element reveal-left flex flex-col justify-center text-left">
              <span className="text-primary-500 font-bold text-sm tracking-widest uppercase mb-3">{t.contact.tag}</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
                {t.contact.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                {t.contact.desc}
              </p>

              {/* Interactive Contact List */}
              <div className="space-y-6">
                {/* Whatsapp Button */}
                <a
                  href="https://wa.me/34696053801"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 transition-all duration-300 cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-2xl">
                    <i className="fab fa-whatsapp"></i>
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{t.contact.options.whatsappTitle}</h4>
                    <p className="text-xs text-emerald-600/80 dark:text-emerald-400/85 mt-0.5">{t.contact.options.whatsappDesc}</p>
                  </div>
                </a>

                {/* Email Button */}
                <a
                  href="mailto:manuelsilvafernandez490@gmail.com"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-primary-500/10 hover:bg-primary-500/20 text-primary-600 dark:text-primary-400 border border-primary-500/30 transition-all duration-300 cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-lg bg-primary-500 bg-gradient-to-br from-primary-500 to-indigo-500 flex items-center justify-center text-white text-2xl">
                    <i className="fas fa-envelope"></i>
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{t.contact.options.emailTitle}</h4>
                    <p className="text-xs text-primary-600/80 dark:text-primary-400/85 mt-0.5">{t.contact.options.emailDesc}</p>
                  </div>
                </a>

                {/* LinkedIn Button */}
                <a
                  href="https://www.linkedin.com/in/pedro-manuel-silva-fernandez-580aab19a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30 transition-all duration-300 cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center text-white text-2xl">
                    <i className="fab fa-linkedin-in"></i>
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{t.contact.options.linkedinTitle}</h4>
                    <p className="text-xs text-blue-600/80 dark:text-blue-400/85 mt-0.5">{t.contact.options.linkedinDesc}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Interactive Contact Form (Reveal Right) */}
            <div className="lg:col-span-7 reveal-element reveal-right bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-8 sm:p-10 shadow-2xl relative">
              <ContactForm lang={lang} />
            </div>

          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-slate-900 dark:bg-slate-950 py-12 border-t border-slate-200 dark:border-slate-900 text-center relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} Pedro Manuel Silva Fernandez. {t.footer.rights}</p>
          
          {/* Quick Links */}
          <div className="flex space-x-6">
            <button onClick={() => handleScrollTo('about')} className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">{t.nav.about}</button>
            <button onClick={() => handleScrollTo('contact')} className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">{t.nav.contact}</button>
          </div>

          {/* Scroll back to top */}
          <button
            onClick={() => handleScrollTo('hero')}
            className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg cursor-pointer"
            title="Volver arriba"
          >
            <i className="fas fa-chevron-up"></i>
          </button>
        </div>
      </footer>
    </>
  );
}
