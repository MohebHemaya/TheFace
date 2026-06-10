import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function Productivity() {
  const { t } = useLanguage();

  const prodFeatures = [
    { title: t('prod_1_title'), desc: t('prod_1_desc') },
    { title: t('prod_2_title'), desc: t('prod_2_desc') },
    { title: t('prod_3_title'), desc: t('prod_3_desc') }
  ];

  return (
    <section className="py-24 bg-brand-navy text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-black mb-3"
          >
            {t('prod_title_1')} <span className="text-brand-primary">{t('prod_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl font-body text-gray-400 uppercase tracking-widest"
          >
            {t('prod_subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {prodFeatures.map((feat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2 }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-primary to-[#00ffff] rounded-3xl opacity-0 group-hover:opacity-30 blur transition duration-500" style={{ willChange: 'opacity' }}></div>
              <div className="relative bg-[#000a1b] border border-white/10 p-8 rounded-3xl text-center h-full group-hover:border-white/20 transition-all duration-300 group-hover:-translate-y-2">
                <div className="w-16 h-16 mx-auto bg-brand-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(1,143,252,0.3)]">
                  <div className="w-8 h-8 bg-gradient-to-r from-brand-primary to-[#00ffff] rounded-full animate-pulse shadow-[0_0_20px_rgba(0,255,255,0.8)]"></div>
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4 text-white group-hover:text-brand-primary transition-colors duration-300">
                  {feat.title}
                </h3>
                <p className="font-body text-gray-400 leading-relaxed text-lg group-hover:text-gray-300">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
