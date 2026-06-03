'use client';

import React, { useState, useEffect } from 'react';
import { Language, translations } from '@/lib/i18n';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[lang].nav;

  // Initialize theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md border-b ${
        scrolled
          ? 'h-16 bg-white/90 border-slate-200/80 dark:bg-darkBg/90 dark:border-slate-800/80 shadow-md'
          : 'h-20 bg-white/75 border-slate-200/50 dark:bg-darkBg/75 dark:border-slate-800/50'
      } flex items-center`}
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" onClick={(e) => handleLinkClick(e, 'hero')} className="flex items-center space-x-2 group">
          <span className="bg-gradient-to-r from-primary-500 to-indigo-500 text-white p-2 rounded-xl font-bold text-sm sm:text-md shadow-lg group-hover:scale-105 transition-transform duration-300">
            &lt;/&gt;
          </span>
          <span className="font-extrabold text-lg sm:text-xl tracking-wide text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
            <span className="hidden sm:inline">Pedro </span>Manuel <span className="text-primary-500">Silva</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, 'about')}
            className="text-sm font-medium hover:text-primary-500 transition-colors text-slate-600 dark:text-slate-300"
          >
            {t.about}
          </a>
          <a
            href="#skills"
            onClick={(e) => handleLinkClick(e, 'skills')}
            className="text-sm font-medium hover:text-primary-500 transition-colors text-slate-600 dark:text-slate-300"
          >
            {t.skills}
          </a>
          {/* 
          <a
            href="#projects"
            onClick={(e) => handleLinkClick(e, 'projects')}
            className="text-sm font-medium hover:text-primary-500 transition-colors text-slate-600 dark:text-slate-300"
          >
            {t.projects}
          </a>
          */}
          <a
            href="#experience"
            onClick={(e) => handleLinkClick(e, 'experience')}
            className="text-sm font-medium hover:text-primary-500 transition-colors text-slate-600 dark:text-slate-300"
          >
            {t.experience}
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="text-sm font-medium hover:text-primary-500 transition-colors text-slate-600 dark:text-slate-300"
          >
            {t.contact}
          </a>
        </nav>

        {/* Controls Panel */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Language Switcher */}
          <div className="hidden md:flex items-center space-x-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/50 dark:border-slate-700/30">
            {(['es', 'en', 'ca'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 py-1 text-xs font-bold rounded-lg uppercase transition-all cursor-pointer ${
                  lang === l
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800/60 dark:text-yellow-400 dark:hover:bg-slate-800/80 transition-all duration-300 shadow-md cursor-pointer"
            aria-label="Cambiar tema"
          >
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'} text-md sm:text-lg`}></i>
          </button>

          {/* Quick Contact CTA */}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center space-x-2 px-5 h-11 bg-gradient-to-r from-primary-600 to-indigo-600 text-white font-semibold rounded-xl hover:opacity-90 shadow-md transition-all glow-btn cursor-pointer"
          >
            <span>{t.hire}</span>
            <i className="fas fa-arrow-right text-xs"></i>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white focus:outline-none cursor-pointer"
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className={`md:hidden absolute ${scrolled ? 'top-16' : 'top-20'} left-0 w-full bg-white/95 dark:bg-darkBg/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-lg transition-all duration-350 shadow-lg`}>
          <div className="flex flex-col space-y-4 px-6 py-6 text-left">
            <a
              href="#about"
              onClick={(e) => handleLinkClick(e, 'about')}
              className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-primary-500"
            >
              {t.about}
            </a>
            <a
              href="#skills"
              onClick={(e) => handleLinkClick(e, 'skills')}
              className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-primary-500"
            >
              {t.skills}
            </a>
            {/* 
            <a
              href="#projects"
              onClick={(e) => handleLinkClick(e, 'projects')}
              className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-primary-500"
            >
              {t.projects}
            </a>
            */}
            <a
              href="#experience"
              onClick={(e) => handleLinkClick(e, 'experience')}
              className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-primary-500"
            >
              {t.experience}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-primary-500"
            >
              {t.contact}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="flex justify-center items-center space-x-2 px-5 py-3 bg-primary-600 text-white font-semibold rounded-xl cursor-pointer"
            >
              <span>{t.hire}</span>
            </a>

            {/* Language Switcher for Mobile Drawer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800/60">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {lang === 'es' ? 'Idioma:' : lang === 'ca' ? 'Idioma:' : 'Language:'}
              </span>
              <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/50 dark:border-slate-700/30">
                {(['es', 'en', 'ca'] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg uppercase transition-all cursor-pointer ${
                      lang === l
                        ? 'bg-primary-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-white'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
