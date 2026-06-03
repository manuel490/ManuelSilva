'use client';

import React, { useState, useEffect } from 'react';
import { Language, translations } from '@/lib/i18n';

interface TerminalProps {
  lang: Language;
}

export default function Terminal({ lang }: TerminalProps) {
  const [activeTab, setActiveTab] = useState<'about' | 'stack' | 'vision'>('about');
  const [displayText, setDisplayText] = useState('');

  const t = translations[lang].terminal;

  // Build the code strings dynamically depending on lang
  const getTerminalCode = (tab: 'about' | 'stack' | 'vision') => {
    if (tab === 'about') {
      return `const developer = {
  name: "${t.profile.name.split(': ')[1]?.replace(/'/g, '') || 'Manuel Silva'}",
  role: "${t.profile.role.split(': ')[1]?.replace(/'/g, '') || 'Full Stack Developer'}",
  passion: "${t.profile.passion.split(': ')[1]?.replace(/'/g, '') || 'Clean code'}",
  status: "${t.profile.status.split(': ')[1]?.replace(/'/g, '') || 'Active'}"
};`;
    } else if (tab === 'stack') {
      return `const techStack = {
  frontend: ${t.stack.front.split(': ')[1] || '[]'},
  backend: ${t.stack.back.split(': ')[1] || '[]'},
  tools: ${t.stack.tools.split(': ')[1] || '[]'}
};`;
    } else {
      return `const mission = () => {
  return "${t.vision.mission.split(': ')[1]?.replace(/'/g, '') || ''}" +
         " y ${t.vision.quality.split(': ')[1]?.replace(/'/g, '') || ''}" +
         " en ${t.vision.learning.split(': ')[1]?.replace(/'/g, '') || ''}";
};`;
    }
  };

  useEffect(() => {
    const rawText = getTerminalCode(activeTab);
    let index = 0;
    setDisplayText('');

    const interval = setInterval(() => {
      if (index < rawText.length) {
        setDisplayText(rawText.substring(0, index) + '|');
        index += 3;
      } else {
        clearInterval(interval);
        setDisplayText(rawText);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [activeTab, lang]);

  return (
    <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl shadow-primary-500/10">
      {/* Window header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800/80">
        <div className="flex space-x-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
        </div>
        <span className="text-xs text-slate-450 font-medium fira-code">developer.js</span>
        <span className="text-xs text-slate-500 font-medium flex items-center">
          <i className="fas fa-lock text-[10px] mr-1"></i>Secure
        </span>
      </div>
      
      {/* Terminal Body */}
      <div className="p-4 sm:p-6 fira-code text-xs sm:text-sm overflow-hidden h-80 flex flex-col justify-between text-slate-200">
        <pre className="whitespace-pre-wrap font-mono leading-relaxed text-emerald-400 text-left">
          <code>{displayText}</code>
        </pre>
        
        {/* Terminal Tabs/Controls */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800/80">
          <button
            onClick={() => setActiveTab('about')}
            className={`py-1.5 px-2 text-xs rounded-md transition-colors font-semibold cursor-pointer ${
              activeTab === 'about'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-900 hover:bg-primary-600/70 text-slate-300 hover:text-white'
            }`}
          >
            {lang === 'es' ? 'Perfil' : lang === 'en' ? 'Profile' : 'Perfil'}
          </button>
          <button
            onClick={() => setActiveTab('stack')}
            className={`py-1.5 px-2 text-xs rounded-md transition-colors font-semibold cursor-pointer ${
              activeTab === 'stack'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-900 hover:bg-primary-600/70 text-slate-300 hover:text-white'
            }`}
          >
            Stack
          </button>
          <button
            onClick={() => setActiveTab('vision')}
            className={`py-1.5 px-2 text-xs rounded-md transition-colors font-semibold cursor-pointer ${
              activeTab === 'vision'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-900 hover:bg-primary-600/70 text-slate-300 hover:text-white'
            }`}
          >
            {lang === 'es' ? 'Misión' : lang === 'en' ? 'Mission' : 'Missió'}
          </button>
        </div>
      </div>
    </div>
  );
}
