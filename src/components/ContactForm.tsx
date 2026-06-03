'use client';

import React, { useState } from 'react';
import { Language, translations } from '@/lib/i18n';

interface ContactFormProps {
  lang: Language;
}

export default function ContactForm({ lang }: ContactFormProps) {
  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const t = translations[lang].contact;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    // Fallback to simulation if no environment endpoint is set
    if (!endpoint || endpoint.trim() === '' || endpoint.includes('placeholder')) {
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', project: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      }, 1500);
      return;
    }

    const requestBody: Record<string, string> = {
      name: formData.name,
      email: formData.email,
      project: formData.project,
      message: formData.message,
    };

    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (web3Key && endpoint.includes('web3forms.com')) {
      requestBody['access_key'] = web3Key;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', project: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send email');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
            {t.form.name}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder={t.form.placeholderName}
            className="w-full px-5 py-3.5 rounded-xl bg-white border border-slate-200 focus:border-primary-500 dark:bg-slate-900/60 dark:border-slate-800/80 focus:outline-none dark:text-white transition-colors duration-300"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
            {t.form.email}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder={t.form.placeholderEmail}
            className="w-full px-5 py-3.5 rounded-xl bg-white border border-slate-200 focus:border-primary-500 dark:bg-slate-900/60 dark:border-slate-800/80 focus:outline-none dark:text-white transition-colors duration-300"
          />
        </div>
      </div>
      <div>
        <label htmlFor="project" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          {t.form.project}
        </label>
        <input
          type="text"
          id="project"
          name="project"
          value={formData.project}
          onChange={handleChange}
          placeholder={t.form.projectPlaceholder}
          className="w-full px-5 py-3.5 rounded-xl bg-white border border-slate-200 focus:border-primary-500 dark:bg-slate-900/60 dark:border-slate-800/80 focus:outline-none dark:text-white transition-colors duration-300"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          {t.form.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder={t.form.placeholderMessage}
          className="w-full px-5 py-3.5 rounded-xl bg-white border border-slate-200 focus:border-primary-500 dark:bg-slate-900/60 dark:border-slate-800/80 focus:outline-none dark:text-white transition-colors duration-300 resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full py-4 px-6 bg-gradient-to-r from-primary-600 to-indigo-600 hover:opacity-95 text-white font-bold rounded-xl shadow-lg transition-all glow-btn flex justify-center items-center cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? (
          <>
            <i className="fas fa-spinner animate-spin mr-2"></i>
            {t.feedback.sending}
          </>
        ) : (
          t.form.submit
        )}
      </button>

      {/* Interactive feedback banners */}
      {status === 'success' && (
        <div className="mt-6 p-4 rounded-xl text-center bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center space-x-2">
          <i className="fas fa-check-circle text-lg"></i>
          <span>{t.feedback.success}</span>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-6 p-4 rounded-xl text-center bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 flex items-center justify-center space-x-2">
          <i className="fas fa-exclamation-circle text-lg"></i>
          <span>
            {lang === 'es'
              ? 'Hubo un error al enviar tu mensaje. Por favor, inténtalo de nuevo.'
              : lang === 'en'
              ? 'There was an error sending your message. Please try again.'
              : 'Hi ha hagut un error en enviar el teu missatge. Si us plau, torna-ho a intentar.'}
          </span>
        </div>
      )}
    </form>
  );
}
