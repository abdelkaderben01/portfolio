import type { SkillGroup } from '../data/portfolio';

export function SkillSection({ skills }: { skills: SkillGroup[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {skills.map((group) => (
        <div key={group.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="mb-4 text-xl font-semibold text-white">{group.title}</h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span key={item} className="rounded-full border border-slate-600/80 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
