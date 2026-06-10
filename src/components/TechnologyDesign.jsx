import React from 'react';
import { motion } from 'framer-motion';
import { FiMonitor, FiCloud, FiDroplet } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function TechnologyDesign() {
  const { t } = useLanguage();

  const techFeatures = [
    {
      icon: FiMonitor,
      title: t('tech_1_title'),
      desc: t('tech_1_desc')
    },
    {
      icon: FiCloud,
      title: t('tech_2_title'),
      desc: t('tech_2_desc')
    },
    {
      icon: FiDroplet,
      title: t('tech_3_title'),
      desc: t('tech_3_desc')
    }
  ];

  return (
    <section id="technology" className="py-24 bg-white text-brand-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-black mb-3 text-brand-navy"
          >
            {t('tech_title_1')} <span className="text-brand-primary">{t('tech_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl font-body text-gray-500 uppercase tracking-widest"
          >
            {t('tech_subtitle')}
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Features */}
          <div className="flex-1 w-full flex flex-col gap-8">
            {techFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="flex gap-6 items-start group"
                >
                  <div className="w-16 h-16 shrink-0 bg-brand-light group-hover:bg-brand-primary rounded-2xl flex items-center justify-center transition-colors duration-300 shadow-lg">
                    <Icon className="text-brand-primary group-hover:text-white text-3xl transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-heading mb-2 text-brand-navy">
                      {feat.title}
                    </h3>
                    <p className="font-body text-gray-600 leading-relaxed text-lg">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Kiosk Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 blue-glow">
              <img src="/assets/tech_showcase.png" alt="Technology & Design" className="w-full h-full object-cover" />
              
              <div className="absolute bottom-6 left-6 right-6" />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
