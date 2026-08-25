import type { FormEvent } from 'react';
import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail, FiMapPin } from 'react-icons/fi';
import { getPortfolio } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const [submissionState, setSubmissionState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const { locale } = useLanguage();
  const portfolio = getPortfolio(locale);
  const copy = locale === 'fr'
    ? {
        badge: 'Contact',
        title: 'Entrons en contact',
        intro: 'Vous avez une opportunite, un projet ou souhaitez simplement echanger ? N’hesitez pas a me contacter.',
        email: 'Email',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        location: 'Localisation',
        name: 'Nom',
        subject: 'Sujet',
        message: 'Message',
        yourName: 'Votre nom',
        yourEmail: 'vous@exemple.com',
        projectOrOpportunity: 'Projet ou opportunite',
        messagePlaceholder: 'Parlez-moi de votre idee...',
        send: 'Envoyer le message',
        thanks: 'Merci ! Votre message a bien ete envoye.',
        error: 'Une erreur est survenue. Vous pouvez aussi m’écrire directement par email.',
        profile: 'Profil'
      }
    : {
        badge: 'Contact',
        title: 'Let’s Connect',
        intro: 'Have an opportunity, a project or simply want to connect? Feel free to contact me.',
        email: 'Email',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        location: 'Location',
        name: 'Name',
        subject: 'Subject',
        message: 'Message',
        yourName: 'Your name',
        yourEmail: 'you@example.com',
        projectOrOpportunity: 'Project or opportunity',
        messagePlaceholder: 'Tell me about your idea...',
        send: 'Send Message',
        thanks: 'Thanks! Your message has been sent.',
        error: 'Something went wrong. You can also email me directly.',
        profile: 'Profile'
      };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionState('sending');

    try {
      const form = event.currentTarget;
      const response = await fetch('https://formsubmit.co/ajax/abdelkaderbenyacoub93@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });

      if (!response.ok) throw new Error('Message submission failed');
      form.reset();
      setSubmissionState('success');
    } catch {
      setSubmissionState('error');
    }
  };

  return (
    <main className="bg-[#F7F9FC] min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-3 inline-flex rounded-full border border-[#DCE5F0] bg-[#F5F8FC] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#506176]">
            {copy.badge}
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.06em] text-[#132238] md:text-6xl">{copy.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#506176] md:text-lg">
            {copy.intro}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="space-y-4">
            <a href={`mailto:${portfolio.email}`} className="flex items-center gap-4 rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-4 text-[#132238] transition hover:border-[#B8C7D9]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#DCE5F0] text-[#2563EB]"><FiMail size={18} /></span>
              <div>
                <div className="text-[#132238]">{copy.email}</div>
                <div className="text-sm text-[#506176]">{portfolio.email}</div>
              </div>
            </a>

            <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-4 text-[#132238] transition hover:border-[#B8C7D9]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#DCE5F0] text-[#2563EB]"><FaLinkedin size={18} /></span>
              <div>
                <div className="text-[#132238]">{copy.linkedin}</div>
                <div className="text-sm text-[#506176]">linkedin.com/in/abdelkader-benyacoub</div>
              </div>
            </a>

            <a href={portfolio.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-4 text-[#132238] transition hover:border-[#B8C7D9]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#DCE5F0] text-[#2563EB]"><FaGithub size={18} /></span>
              <div>
                <div className="text-[#132238]">{copy.github}</div>
                <div className="text-sm text-[#506176]">github.com/abdelkaderben01</div>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-4 text-[#132238]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#DCE5F0] text-[#2563EB]"><FiMapPin size={18} /></span>
              <div>
                <div className="text-[#132238]">{copy.location}</div>
                <div className="text-sm text-[#506176]">{portfolio.location}</div>
              </div>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="rounded-[2rem] border border-[#DCE5F0] bg-white p-6 shadow-sm">
            <input type="hidden" name="_subject" value="Nouveau message depuis le portfolio" />
            <input type="hidden" name="_captcha" value="true" />
            <input type="hidden" name="_template" value="table" />
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block text-sm text-[#132238]">
                <span className="mb-2 block">{copy.name}</span>
                <input required name="name" type="text" className="w-full rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] px-4 py-3 text-[#132238] outline-none ring-0 transition focus:border-[#2563EB]" placeholder={copy.yourName} />
              </label>

              <label className="block text-sm text-[#132238]">
                <span className="mb-2 block">{copy.email}</span>
                <input required name="email" type="email" className="w-full rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] px-4 py-3 text-[#132238] outline-none ring-0 transition focus:border-[#2563EB]" placeholder={copy.yourEmail} />
              </label>
            </div>

            <label className="mt-5 block text-sm text-[#132238]">
              <span className="mb-2 block">{copy.subject}</span>
              <input required name="subject" type="text" className="w-full rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] px-4 py-3 text-[#132238] outline-none ring-0 transition focus:border-[#2563EB]" placeholder={copy.projectOrOpportunity} />
            </label>

            <label className="mt-5 block text-sm text-[#132238]">
              <span className="mb-2 block">{copy.message}</span>
              <textarea required name="message" rows={6} className="w-full rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] px-4 py-3 text-[#132238] outline-none ring-0 transition focus:border-[#2563EB]" placeholder={copy.messagePlaceholder} />
            </label>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <button type="submit" disabled={submissionState === 'sending'} className="rounded-full bg-[#F5F8FC] border border-[#DCE5F0] px-6 py-3 text-sm font-semibold text-[#132238] shadow-sm transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">
                {submissionState === 'sending' ? 'Envoi...' : copy.send}
              </button>
              {submissionState === 'success' && <p className="text-sm text-emerald-600">{copy.thanks}</p>}
              {submissionState === 'error' && <p className="text-sm text-red-600">{copy.error}</p>}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
