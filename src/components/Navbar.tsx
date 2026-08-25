import { FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const navByLocale = {
  fr: [
    { label: 'Accueil', href: '/' },
    { label: 'Biographie', href: '/biography' },
    { label: 'Projets', href: '/projects' },
    { label: 'Contact', href: '/contact' }
  ],
  en: [
    { label: 'Home', href: '/' },
    { label: 'Biography', href: '/biography' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' }
  ]
} as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale } = useLanguage();
  const navItems = navByLocale[locale];
  const contactLabel = locale === 'fr' ? 'Contact' : 'Contact';
  const languageLabel = locale === 'fr' ? 'Langue' : 'Language';

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE5F0] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-sm font-bold tracking-tight text-[#132238]">
          Abdelkader Benyacoub
        </NavLink>

        <nav className="hidden items-center gap-4 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `relative rounded-md px-3 py-2 text-sm transition ${
                  isActive
                    ? 'bg-[#F5F8FC] text-[#2563EB] font-semibold before:absolute before:-bottom-2 before:left-1/2 before:h-0.5 before:w-8 before:-translate-x-1/2 before:bg-[#2563EB]'
                    : 'text-[#506176] hover:text-[#132238]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="inline-flex overflow-hidden rounded-md border border-[#DCE5F0] bg-white">
            <button
              type="button"
              onClick={() => setLocale('fr')}
              className={`px-3 py-2 text-xs font-semibold ${locale === 'fr' ? 'bg-[#F5F8FC] text-[#2563EB]' : 'text-[#506176]'}`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`px-3 py-2 text-xs font-semibold ${locale === 'en' ? 'bg-[#F5F8FC] text-[#2563EB]' : 'text-[#506176]'}`}
            >
              EN
            </button>
          </div>

          <NavLink
            to="/contact"
            className="rounded-md bg-[#F5F8FC] px-4 py-2 text-sm font-semibold text-[#2563EB] shadow-sm"
          >
            {contactLabel}
          </NavLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE5F0] bg-white text-[#132238] md:hidden"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-[#DCE5F0] bg-white px-4 py-4 md:hidden">
          <div className="mb-3 flex items-center gap-2 px-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#506176]">{languageLabel}</span>
            <button type="button" onClick={() => setLocale('fr')} className={`rounded-md px-3 py-1.5 text-xs font-semibold ${locale === 'fr' ? 'bg-[#F5F8FC] text-[#2563EB]' : 'text-[#506176]'}`}>FR</button>
            <button type="button" onClick={() => setLocale('en')} className={`rounded-md px-3 py-1.5 text-xs font-semibold ${locale === 'en' ? 'bg-[#F5F8FC] text-[#2563EB]' : 'text-[#506176]'}`}>EN</button>
          </div>

          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className="rounded-md px-3 py-2 text-sm text-[#132238]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
