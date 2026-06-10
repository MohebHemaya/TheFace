import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiMaximize, FiCpu } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function KeyAdvantages() {
  const { t } = useLanguage();

  const advantages = [
    {
      title: t('adv_1_title'),
      desc: t('adv_1_desc'),
      icon: FiTrendingUp
    },
    {
      title: t('adv_2_title'),
      desc: t('adv_2_desc'),
      icon: FiMaximize
    },
    {
      title: t('adv_3_title'),
      desc: t('adv_3_desc'),
      icon: FiCpu
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-brand-light text-brand-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-black mb-3 text-brand-navy tracking-tight"
          >
            {t('adv_title_1')} <span className="text-brand-primary">{t('adv_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl font-body text-gray-500 uppercase tracking-widest"
          >
            {t('adv_subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advantages.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 relative overflow-hidden group"
              >
                {/* Decorative gradient blob */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl group-hover:bg-brand-primary/20 transition-colors duration-500"></div>
                
                <div className="w-16 h-16 bg-brand-light text-brand-primary rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-md transition-transform group-hover:scale-110 duration-300">
                  <Icon />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4 text-brand-navy">{adv.title}</h3>
                <p className="text-gray-600 font-body leading-relaxed text-lg">{adv.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
