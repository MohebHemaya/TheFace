import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiCoffee, FiCreditCard, FiSettings, FiCheckCircle } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function CustomerJourney() {
  const { t, lang } = useLanguage();
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const steps = [
    {
      icon: FiCoffee,
      title: t('journey_1_title'),
      desc: t('journey_1_desc')
    },
    {
      icon: FiCreditCard,
      title: t('journey_2_title'),
      desc: t('journey_2_desc')
    },
    {
      icon: FiSettings,
      title: t('journey_3_title'),
      desc: t('journey_3_desc')
    },
    {
      icon: FiCheckCircle,
      title: t('journey_4_title'),
      desc: t('journey_4_desc')
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-brand-light to-white text-brand-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-black mb-3 text-brand-navy tracking-tight"
          >
            {t('journey_title_1')} <span className="text-brand-primary">{t('journey_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl font-body text-gray-500 uppercase tracking-widest"
          >
            {t('journey_subtitle')}
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Generated Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img src="/assets/customer_journey.png" alt="Smart Kiosk Interface" className="w-full h-full object-cover" />
              {/* Premium overlay glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass p-4 rounded-xl border border-white/20 backdrop-blur-md">
                  <p className="text-white font-heading tracking-widest text-sm mb-1 opacity-80">{t('journey_overlay_1')}</p>
                  <p className="text-white font-body font-bold">{t('journey_overlay_2')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Timeline */}
          <div className="flex-1 w-full relative px-4 lg:px-10">
            {/* Vertical Line */}
            <div className={`absolute top-0 bottom-0 w-1 bg-gray-200 rounded-full ${lang === 'ar' ? 'right-8 lg:right-14' : 'left-8 lg:left-14'}`}>
              <motion.div 
                className="w-full bg-brand-primary origin-top rounded-full"
                style={{ scaleY }}
              />
            </div>

            {/* Steps */}
            <div className="flex flex-col gap-12 relative z-10">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: idx * 0.2, duration: 0.6 }}
                    className="flex flex-row items-start gap-6 lg:gap-8 relative"
                  >
                    {/* Icon Circle */}
                    <div className="w-16 h-16 shrink-0 rounded-full bg-white border-4 border-brand-primary shadow-xl flex items-center justify-center relative z-10 blue-glow">
                      <Icon className="text-2xl text-brand-primary" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 pt-3">
                      <h3 className="text-2xl font-bold font-heading mb-2 text-brand-navy tracking-wide">{step.title}</h3>
                      <p className="text-gray-600 font-body text-lg leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
