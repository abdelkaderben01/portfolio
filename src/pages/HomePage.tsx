import { FiDownload, FiMail, FiMapPin } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { getPortfolio } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
// Timeline not used on Home after light refactor

export function HomePage() {
  const { locale } = useLanguage();
  const portfolio = getPortfolio(locale);
  const copy = locale === 'fr'
    ? {
        openToWork: 'Open to Work',
        greeting: 'Bonjour, je suis',
        viewBiography: 'Voir la biographie',
        downloadCv: 'Telecharger le CV',
        contactMe: 'Me contacter',
        contactTitle: 'Me contacter',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'Email',
        profile: 'Profil',
        projects: 'Projets',
        location: 'Localisation'
      }
    : {
        openToWork: 'Open to Work',
        greeting: 'Hi, I’m',
        viewBiography: 'View Biography',
        downloadCv: 'Download CV',
        contactMe: 'Contact Me',
        contactTitle: 'Contact me',
        linkedin: 'LinkedIn',
        github: 'GitHub',
        email: 'Email',
        profile: 'Profile',
        projects: 'Projects',
        location: 'Location'
      };

  return (
    <main className="bg-white min-h-screen">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#DCE5F0] bg-white p-6 shadow-sm md:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="mb-5 inline-flex rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#15803D]">
                {copy.openToWork}
              </span>

              <h1 className="text-5xl font-semibold tracking-[-0.08em] text-[#132238] sm:text-6xl lg:text-7xl">
                {copy.greeting} <span className="block text-[#132238]">{portfolio.name}</span>
              </h1>

              <h2 className="mt-6 text-2xl font-medium tracking-[-0.06em] text-[#506176] sm:text-3xl">
                {portfolio.title}
              </h2>

              <p className="mt-6 max-w-xl text-lg text-[#506176]">{portfolio.tagline}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                {portfolio.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-[#DCE5F0] bg-[#F5F8FC] px-3 py-2 text-sm text-[#506176]">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/biography"
                  className="inline-flex items-center justify-center rounded-full bg-[#F5F8FC] px-6 py-3 text-base font-semibold text-[#132238] shadow-sm transition hover:-translate-y-0.5"
                >
                  {copy.viewBiography}
                </Link>
                <a
                  href={portfolio.cvUrl}
                  download
                  className="inline-flex items-center justify-center rounded-full border border-[#DCE5F0] bg-white px-6 py-3 text-base font-semibold text-[#132238] transition hover:border-[#B8C7D9] hover:text-[#132238]"
                >
                  <FiDownload size={18} className="mr-2" /> {copy.downloadCv}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#DCE5F0] bg-white px-6 py-3 text-base font-semibold text-[#132238] transition hover:border-[#B8C7D9] hover:text-[#132238]"
                >
                  {copy.contactMe}
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5 text-base text-[#506176]">
                <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[#132238]">
                  <FaLinkedin size={17} /> {copy.linkedin}
                </a>
                <a href={portfolio.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[#132238]">
                  <FaGithub size={17} /> {copy.github}
                </a>
                <a href={`mailto:${portfolio.email}`} className="inline-flex items-center gap-2 hover:text-[#132238]">
                  <FiMail size={17} /> {copy.email}
                </a>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative w-full max-w-[420px] overflow-hidden rounded-[2rem] border border-[#DCE5F0] bg-[#F5F8FC] p-4 shadow-sm">
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1 text-[0.64rem] font-semibold tracking-[0.18em] text-[#15803D]">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" /> {copy.openToWork}
                </div>
                <img src={portfolio.profileImage} alt={portfolio.name} className="h-[440px] w-full rounded-[1.5rem] object-cover object-center" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-[#DCE5F0] bg-[#F5F8FC] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#506176]">
              {locale === 'fr' ? 'Contact' : 'Contact'}
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.06em] text-[#132238] md:text-5xl">{copy.contactTitle}</h2>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-4">
          <a href={`mailto:${portfolio.email}`} className="rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-5 text-center transition hover:border-[#B8C7D9]">
            <FiMail className="mx-auto mb-3 text-[#2563EB]" size={20} />
            <div className="text-[#132238]">{copy.email}</div>
            <div className="mt-2 text-sm text-[#506176]">{portfolio.email}</div>
          </a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-5 text-center transition hover:border-[#B8C7D9]">
            <FaLinkedin className="mx-auto mb-3 text-[#2563EB]" size={20} />
            <div className="text-[#132238]">{copy.linkedin}</div>
            <div className="mt-2 text-sm text-[#506176]">{copy.profile}</div>
          </a>
          <a href={portfolio.github} target="_blank" rel="noreferrer" className="rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-5 text-center transition hover:border-[#B8C7D9]">
            <FaGithub className="mx-auto mb-3 text-[#2563EB]" size={20} />
            <div className="text-[#132238]">{copy.github}</div>
            <div className="mt-2 text-sm text-[#506176]">{copy.projects}</div>
          </a>
          <div className="rounded-2xl border border-[#DCE5F0] bg-[#F5F8FC] p-5 text-center">
            <FiMapPin className="mx-auto mb-3 text-[#2563EB]" size={20} />
            <div className="text-[#132238]">{copy.location}</div>
            <div className="mt-2 text-sm text-[#506176]">{portfolio.location}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
