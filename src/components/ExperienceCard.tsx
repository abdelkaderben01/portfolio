import type { Experience } from '../data/portfolio';

export function ExperienceCard({ item }: { item: Experience }) {
  const fallback = item.company
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <article className="relative w-full rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-sm"> 
      <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-[#2563EB]" />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="max-w-[70%]">
          <div className="text-sm text-[#506176]">{item.period}</div>
          <h3 className="mt-2 text-2xl font-bold text-[#132238]">{item.role}</h3>
          <div className="mt-1 text-sm font-medium text-[#2563EB]">{item.company}</div>
          <p className="mt-3 text-sm text-[#506176] leading-7">{item.description}</p>

          <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-[#506176]">
            {item.achievements.map((ach, idx) => (
              <li key={idx}>{ach}</li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            {item.technologies.map((t) => (
              <span key={t} className="rounded-full border border-[#2563EB] px-3 py-1 text-sm text-[#2563EB] bg-white">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="ml-auto flex items-start justify-end">
          <div className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#DCE5F0] bg-[#F5F8FC] px-2">
            {item.logo ? (
              <img src={item.logo} alt={`${item.company} logo`} className="max-h-12 w-full object-contain" />
            ) : (
              <span className="text-sm font-semibold text-[#132238]">{fallback}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ExperienceCard;
