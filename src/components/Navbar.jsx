import { useState } from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { Menu, X, Globe } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, lang, toggleLang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: t('nav_about'), id: 'about' },
    { name: t('nav_why_us'), id: 'why-us' },
    { name: t('nav_how_it_works'), id: 'how-it-works' },
    { name: t('nav_technology'), id: 'technology' },
    { name: t('nav_activities'), id: 'activities' },
    { name: t('nav_contact'), id: 'contact' },
  ];

  const activeId = useScrollSpy(navLinks.map(link => link.id), 100);

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      setIsOpen(false);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#000a1b]/80 backdrop-blur-xl border-b border-white/10 transition-all shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link 
            to="/"
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
            onClick={() => { if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <img src="/logoLight.PNG" alt="THE FACE Logo" className="h-12 w-auto object-contain filter drop-shadow-[0_0_10px_rgba(1,143,252,0.5)]" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-6 lg:space-x-8 space-x-reverse">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={twMerge(
                    "font-body text-sm uppercase tracking-wider transition-colors hover:text-brand-primary mx-4",
                    activeId === link.id ? "text-brand-primary font-semibold" : "text-gray-300"
                  )}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Desktop & Lang Toggle */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors uppercase font-body font-bold text-sm"
            >
              <Globe className="w-5 h-5" />
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-brand-primary hover:bg-brand-secondary text-white px-6 py-2 rounded-full font-heading tracking-wider transition-colors shadow-lg blue-glow"
            >
              {t('nav_get_in_touch')}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden items-center gap-4">
            <button 
              onClick={toggleLang}
              className="text-gray-300 hover:text-white transition-colors font-body font-bold"
            >
              <Globe className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white inline-flex items-center justify-center p-2 rounded-md focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-brand-navy border-b border-white/10 absolute top-20 left-0 w-full shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={twMerge(
                  "block px-3 py-2 rounded-md text-base font-medium font-body uppercase tracking-wide w-full text-center",
                  activeId === link.id ? "text-brand-primary bg-white/5" : "text-gray-300 hover:text-white hover:bg-white/5"
                )}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="mt-4 bg-brand-primary text-white w-[90%] px-6 py-3 rounded-full font-heading tracking-wider"
            >
              {t('nav_get_in_touch')}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
