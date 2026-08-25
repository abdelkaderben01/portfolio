import { FiArrowUpRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { getPortfolio } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function ProjectsPage() {
  const { locale } = useLanguage();
  const portfolio = getPortfolio(locale);
  const copy = locale === 'fr'
    ? { badge: 'Projets', title: 'Projets principaux', github: 'GitHub', viewDetails: 'Voir details' }
    : { badge: 'Projects', title: 'Featured projects', github: 'GitHub', viewDetails: 'View Details' };

  return (
    <main className="bg-[#F7F9FC] min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 inline-flex rounded-full border border-[#DCE5F0] bg-[#F5F8FC] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#506176]">
            {copy.badge}
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.06em] text-[#132238] md:text-6xl">{copy.title}</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-[1.5rem] border border-[#DCE5F0] bg-white shadow-sm">
              <div className="h-48 bg-[#F5F8FC] p-4">
                <div className="flex h-full items-end rounded-[0.8rem] border border-[#DCE5F0] bg-white p-4">
                  <span className="rounded-full border border-[#DCE5F0] bg-[#F5F8FC] px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h2 className="text-2xl font-semibold text-[#132238]">{project.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[#506176]">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-[#DCE5F0] bg-[#F5F8FC] px-2.5 py-1 text-[0.62rem] font-medium text-[#2563EB]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#DCE5F0] bg-white px-3 py-2 text-sm text-[#132238]">
                      <FaGithub size={14} /> {copy.github}
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} className="inline-flex items-center gap-2 rounded-full border border-[#DCE5F0] bg-[#F5F8FC] px-3 py-2 text-sm font-semibold text-[#132238]">
                      {copy.viewDetails} <FiArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
