import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-navy border-t border-brand-primary/20 pt-20 pb-10 text-white relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 border-b border-white/10 pb-16">
          
          {/* Brand Info */}
          <div className="flex-1 text-center md:text-start flex flex-col items-center md:items-start">
            <div 
              className="flex items-center justify-center md:justify-start gap-2 cursor-pointer mb-8 hover:scale-105 transition-transform duration-300"
              onClick={scrollToTop}
            >
              <img src="/logoLight.PNG" alt="THE FACE Logo" className="h-24 w-auto object-contain filter drop-shadow-[0_0_15px_rgba(1,143,252,0.4)]" />
            </div>
            
            <p className="text-gray-400 font-body max-w-sm leading-relaxed text-lg">
              {t('footer_desc')}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center md:items-start flex-1 md:ps-12">
            <h4 className="font-heading font-black tracking-widest text-xl mb-6 text-white uppercase">{t('footer_quick_links')}</h4>
            <div className="flex flex-col gap-4">
              <button onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})} className="text-gray-400 hover:text-brand-primary transition-colors font-body text-lg flex items-center gap-2 group"><span className="w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-4"></span>{t('nav_about')}</button>
              <button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({behavior: 'smooth'})} className="text-gray-400 hover:text-brand-primary transition-colors font-body text-lg flex items-center gap-2 group"><span className="w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-4"></span>{t('nav_how_it_works')}</button>
              <button onClick={() => document.getElementById('technology')?.scrollIntoView({behavior: 'smooth'})} className="text-gray-400 hover:text-brand-primary transition-colors font-body text-lg flex items-center gap-2 group"><span className="w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-4"></span>{t('nav_technology')}</button>
            </div>
          </div>

          {/* Contact & Socials */}
          <div className="flex flex-col items-center md:items-start flex-1">
            <h4 className="font-heading font-black tracking-widest text-xl mb-6 text-white uppercase">{t('footer_contact_us')}</h4>
            <a href="mailto:info@theface.com" className="text-gray-400 font-body mb-6 text-lg hover:text-brand-primary transition-colors flex items-center gap-3">
              <FiMail className="text-brand-primary" /> info@theface.com
            </a>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-primary hover:border-brand-primary hover:shadow-[0_0_20px_rgba(1,143,252,0.5)] hover:-translate-y-1 transition-all duration-300">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#00ffff] hover:border-[#00ffff] hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:-translate-y-1 transition-all duration-300">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-primary hover:border-brand-primary hover:shadow-[0_0_20px_rgba(1,143,252,0.5)] hover:-translate-y-1 transition-all duration-300">
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        <div className="pt-8 text-gray-500 font-body flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">&copy; {new Date().getFullYear()} THE FACE. {t('footer_rights')}</p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy-policy" className="hover:text-brand-primary transition-colors">{t('privacy_title')}</Link>
            <Link to="/terms-of-service" className="hover:text-brand-primary transition-colors">{t('terms_title')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
