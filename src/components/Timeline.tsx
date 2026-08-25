import type { Experience, EducationItem } from '../data/portfolio';

export function Timeline({ items, type, variant = 'dark' }: { items: Experience[] | EducationItem[]; type: 'experience' | 'education'; variant?: 'dark' | 'light' }) {
  const isLight = variant === 'light';

  return (
    <div className={`relative space-y-10 before:absolute before:left-4 before:top-0 before:bottom-0 before:w-px ${isLight ? 'before:bg-gray-200 sm:before:left-1/2 sm:before:-translate-x-1/2' : 'before:bg-gradient-to-b before:from-sky-500/80 before:via-slate-500/40 before:to-transparent sm:before:left-1/2 sm:before:-translate-x-1/2'}`}>
      {items.map((item, index) => {
        const isExperience = type === 'experience';
        const experience = isExperience ? (item as Experience) : null;
        const education = !isExperience ? (item as EducationItem) : null;

        return (
          <div key={`${type}-${index}`} className="relative grid gap-5 sm:grid-cols-2 sm:gap-10">
            <div className={isExperience ? 'sm:col-start-1 sm:text-right' : 'sm:col-start-2'}>
              <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${isLight ? 'border border-[#DCE5F0] bg-[#F5F8FC] text-[#506176]' : 'border border-sky-400/20 bg-sky-500/10 text-sky-300'}`}>
                {isExperience ? experience?.period : education?.period}
              </div>
            </div>

            <div className="relative sm:col-start-2">
              <span className={`absolute -left-[2.05rem] top-4 h-4 w-4 rounded-full border-4 ${isLight ? 'border-white bg-[#2563EB]' : 'border-slate-950 bg-sky-400'} shadow-[0_0_0_8px_rgba(56,189,248,0.12)] sm:-left-[1.55rem]`} />
            </div>

            <div className={`rounded-3xl p-6 ${isLight ? 'border border-[#DCE5F0] bg-white shadow-sm' : 'border border-white/10 bg-white/[0.02] shadow-lg shadow-slate-950/20'} ${isExperience ? 'sm:col-start-2' : 'sm:col-start-1 sm:col-span-1 sm:translate-y-2'}`}>
              {isExperience ? (
                <>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <h3 className={`text-xl font-semibold ${isLight ? 'text-[#132238]' : 'text-white'}`}>{experience?.role}</h3>
                    <span className={`text-sm ${isLight ? 'text-[#2563EB]' : 'text-sky-300'}`}>{experience?.company}</span>
                  </div>
                  <p className={`mb-4 text-sm ${isLight ? 'text-[#506176]' : 'text-slate-300'}`}>{experience?.description}</p>
                  <ul className={`mb-4 list-disc space-y-2 pl-5 text-sm ${isLight ? 'text-[#506176]' : 'text-slate-300'}`}>
                    {experience?.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {experience?.technologies.map((tech) => (
                      <span key={tech} className={`${isLight ? 'rounded-full border border-[#2563EB] px-3 py-1 text-sm text-[#2563EB] bg-white' : 'rounded-full border border-slate-600/80 bg-slate-900/80 px-2.5 py-1 text-[0.65rem] font-medium text-slate-200'}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <h3 className={`text-xl font-semibold ${isLight ? 'text-[#132238]' : 'text-white'}`}>{education?.degree}</h3>
                  </div>
                  <p className={`text-sm font-medium ${isLight ? 'text-[#2563EB]' : 'text-sky-300'}`}>{education?.school}</p>
                  <p className={`mt-1 text-sm ${isLight ? 'text-[#506176]' : 'text-slate-300'}`}>{education?.location}</p>
                  {education?.specialty && <p className={`mt-3 text-sm ${isLight ? 'text-[#132238]' : 'text-slate-200'}`}>{education.specialty}</p>}
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
