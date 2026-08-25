import { useState } from 'react';
import { getPortfolio } from '../data/portfolio';
import ExperienceCard from '../components/ExperienceCard';
import SkillCategory from '../components/SkillCategory';
import { useLanguage } from '../context/LanguageContext';

const tabsByLocale = {
  fr: [
    { id: 'experience', label: 'Experience professionnelle' },
    { id: 'education', label: 'Formation' },
    { id: 'skills', label: 'Domaines d’expertise' },
    { id: 'others', label: 'Autres' }
  ],
  en: [
    { id: 'experience', label: 'Professional Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Area of Expertise' },
    { id: 'others', label: 'Others' }
  ]
} as const;

export function BiographyPage() {
  const [active, setActive] = useState('experience');
  const { locale } = useLanguage();
  const portfolio = getPortfolio(locale);
  const tabs = tabsByLocale[locale];
  const subtitle = locale === 'fr' ? 'Developpeur logiciel • Full-Stack • DevOps' : 'Software Developer • Full-Stack • DevOps';
  const specializationLabel = locale === 'fr' ? 'Specialisation' : 'Specialization';
  const languagesLabel = locale === 'fr' ? 'Langues' : 'Languages';
  const interestsLabel = locale === 'fr' ? 'Centres d’interet' : 'Interests';

  return (
    <main className="bg-[#F7F9FC]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 grid items-center gap-8 rounded-3xl border border-[#DCE5F0] bg-white p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="text-5xl font-extrabold text-[#132238]">Abdelkader Benyacoub</h1>
            <p className="mt-4 text-lg font-medium text-[#506176]">{subtitle}</p>
            <p className="mt-6 text-justify text-base leading-8 text-[#506176] md:text-lg">
              {portfolio.shortBio}
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="overflow-hidden rounded-[2rem] border border-[#DCE5F0] bg-[#F5F8FC] p-3 shadow-sm">
              <img
                src={portfolio.profileImage}
                alt={portfolio.name}
                className="h-[320px] w-[280px] rounded-[1.5rem] object-cover object-center sm:h-[360px] sm:w-[320px]"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mb-6 w-full rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex overflow-x-auto gap-3 px-2">
            {tabs.map((t) => {
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className={`whitespace-nowrap rounded-md px-4 py-3 text-sm font-medium transition ${
                    isActive ? 'text-[#132238] font-semibold border-b-2 border-[#2563EB]' : 'text-[#506176]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 h-px bg-[#E6EEF8]" />
        </div>

        <section>
          {active === 'experience' && (
            <div className="grid gap-6">
              {portfolio.experiences.map((exp, idx) => (
                <ExperienceCard key={idx} item={exp} />
              ))}
            </div>
          )}

          {active === 'education' && (
            <div className="grid gap-6">
              {portfolio.education.map((edu, idx) => (
                <div key={idx} className="rounded-2xl border border-[#DCE5F0] bg-white p-6">
                  <div className="text-sm text-[#506176]">{edu.period}</div>
                  <h3 className="mt-2 text-2xl font-bold text-[#132238]">{edu.degree}</h3>
                  <div className="mt-1 text-sm font-medium text-[#2563EB]">{edu.school} — {edu.location}</div>
                  {edu.specialty && <p className="mt-3 text-sm text-[#506176]">{specializationLabel}: <strong className="text-[#132238]">{edu.specialty}</strong></p>}
                </div>
              ))}
            </div>
          )}

          {active === 'skills' && (
            <div className="grid gap-6 md:grid-cols-2">
              {portfolio.skills.map((g) => (
                <SkillCategory key={g.title} title={g.title} items={g.items} />
              ))}
            </div>
          )}

          {active === 'others' && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#DCE5F0] bg-white p-6">
                <h3 className="mb-4 text-lg font-semibold text-[#132238]">{languagesLabel}</h3>
                <div className="space-y-3">
                  {portfolio.languages.map((l) => (
                    <div key={l.name} className="flex items-center justify-between">
                      <div className="text-sm text-[#132238]">{l.name}</div>
                      <div className="text-sm text-[#506176]">{l.level}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE5F0] bg-white p-6">
                <h3 className="mb-4 text-lg font-semibold text-[#132238]">{interestsLabel}</h3>
                <div className="flex flex-wrap gap-2">
                  {portfolio.interests.map((i) => (
                    <span key={i} className="rounded-full border border-[#DCE5F0] px-3 py-2 text-sm text-[#132238] bg-[#F5F8FC]">{i}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
