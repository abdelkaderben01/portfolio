import { FiArrowUpRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import type { ProjectItem } from '../data/portfolio';

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/20 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-sky-300">
          {project.category}
        </span>
      </div>

      <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="rounded-full border border-slate-600/80 bg-slate-950 px-2.5 py-1 text-[0.62rem] font-medium text-slate-200">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-400/40 hover:text-sky-200">
            <FaGithub size={14} /> GitHub
          </a>
        )}
        {project.demo && (
          <a href={project.demo} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-90">
            View Demo <FiArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
