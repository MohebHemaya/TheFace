import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertCircle, FiTrendingUp, FiSmartphone, FiMic, FiUserCheck, FiTool, FiUsers, FiDollarSign } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function ChallengesFuture() {
  const { t } = useLanguage();

  const currentChallenges = [
    {
      icon: FiDollarSign,
      title: t('chal_1_title'),
      desc: t('chal_1_desc')
    },
    {
      icon: FiTool,
      title: t('chal_2_title'),
      desc: t('chal_2_desc')
    },
    {
      icon: FiUsers,
      title: t('chal_3_title'),
      desc: t('chal_3_desc')
    }
  ];

  const futureRoadmap = [
    {
      icon: FiSmartphone,
      title: t('road_1_title'),
      desc: t('road_1_desc')
    },
    {
      icon: FiMic,
      title: t('road_2_title'),
      desc: t('road_2_desc')
    },
    {
      icon: FiUserCheck,
      title: t('road_3_title'),
      desc: t('road_3_desc')
    }
  ];

  return (
    <section className="py-24 bg-brand-light text-brand-navy overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-black mb-3 text-brand-navy tracking-tight"
          >
            {t('future_title_1')} <span className="text-brand-primary">{t('future_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl font-body text-gray-500 uppercase tracking-widest"
          >
            {t('future_subtitle')}
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          
          {/* Current Challenges */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col"
          >
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-200">
                <FiAlertCircle className="text-gray-800 w-7 h-7" />
              </div>
              <h3 className="text-3xl font-heading font-bold text-gray-800">{t('chal_title')}</h3>
            </div>
            
            <div className="space-y-8 flex-1">
              {currentChallenges.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex gap-5 group">
                    <div className="mt-1 w-10 h-10 rounded-full bg-brand-light flex flex-shrink-0 items-center justify-center transition-colors group-hover:bg-gray-200">
                      <Icon className="text-gray-600 w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold font-body text-brand-navy mb-2">{item.title}</h4>
                      <p className="text-gray-600 font-body leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Center Image Divider */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:flex w-64 shrink-0 flex-col items-center justify-center relative"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-px h-full bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
            </div>
            
            <div className="w-48 h-48 rounded-full overflow-hidden border-8 border-brand-light shadow-2xl relative z-10 blue-glow">
              <img src="/assets/future_roadmap.png" alt="AI Future Concept" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Future Roadmap */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex-1 bg-brand-navy text-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col border border-white/5"
          >
            {/* Background Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-primary/20 rounded-full blur-[100px] ltr:-right-32 rtl:-left-32"></div>

            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
              <div className="w-14 h-14 bg-brand-primary/20 rounded-xl flex items-center justify-center border border-brand-primary/30">
                <FiTrendingUp className="text-brand-primary w-7 h-7" />
              </div>
              <h3 className="text-3xl font-heading font-bold text-white">{t('road_title')}</h3>
            </div>
            
            <div className="space-y-8 flex-1 relative z-10">
              {futureRoadmap.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex gap-5 group">
                    <div className="mt-1 w-10 h-10 rounded-full bg-white/5 flex flex-shrink-0 items-center justify-center border border-white/10 transition-colors group-hover:border-brand-primary/50 group-hover:bg-brand-primary/10">
                      <Icon className="text-brand-primary w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold font-body text-brand-primary mb-2">{item.title}</h4>
                      <p className="text-gray-400 font-body leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
