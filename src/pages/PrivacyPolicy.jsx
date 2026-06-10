import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-24 bg-brand-navy min-h-screen relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#000a1b]/80 backdrop-blur-2xl border border-white/10 p-10 md:p-16 rounded-3xl shadow-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-4">{t('privacy_title')}</h1>
          <p className="text-brand-primary font-body mb-10">{t('privacy_updated')}</p>

          <div className="space-y-10 text-gray-300 font-body leading-relaxed text-lg">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">{t('privacy_content_1_title')}</h2>
              <p>{t('privacy_content_1')}</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">{t('privacy_content_2_title')}</h2>
              <p>{t('privacy_content_2')}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">{t('privacy_content_3_title')}</h2>
              <p>{t('privacy_content_3')}</p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
