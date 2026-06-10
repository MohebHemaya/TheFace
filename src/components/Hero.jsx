import { motion } from 'framer-motion';
import { useCounterAnimation } from '../hooks/useCounterAnimation';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  const { ref: cupsRef, count: cupsCount } = useCounterAnimation(300, 2);
  const { ref: timeRef, count: timeCount } = useCounterAnimation(90, 1.5);
  const { ref: consistRef, count: consistCount } = useCounterAnimation(98, 2);
  const { ref: hoursRef, count: hoursCount } = useCounterAnimation(24, 1);

  const scrollToContact = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col bg-brand-navy circuit-bg pt-20 overflow-hidden">
      
      {/* Dynamic Animated Background Elements */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-[100px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-[#00ffff]/20 rounded-full blur-[120px] pointer-events-none" 
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex items-center justify-center w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-12 py-12">
        
        {/* Left Text Content */}
        <div className="flex-1 text-center lg:text-start pt-10 lg:pt-0">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-4 tracking-tighter"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-primary ltr:bg-gradient-to-r rtl:bg-gradient-to-l">
              {t('hero_title_1')}
            </span>
            <br />
            <span className="text-white">{t('hero_title_2')}</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl font-body font-bold text-brand-secondary mb-6"
          >
            {t('hero_subtitle')}
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 font-body mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            {t('hero_desc')}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-brand-primary hover:bg-brand-secondary text-white px-8 py-4 rounded-full font-heading text-lg tracking-wider transition-colors shadow-lg blue-glow-hover"
            >
              {t('hero_btn_discover')}
            </button>
            <button 
              onClick={scrollToContact}
              className="bg-transparent border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full font-heading text-lg tracking-wider transition-colors"
            >
              {t('hero_btn_watch')}
            </button>
          </motion.div>
        </div>

        {/* Right Floating Robot */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center items-center relative"
        >
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative z-10 w-64 md:w-96 filter drop-shadow-[0_0_30px_rgba(0,191,253,0.8)]"
          >
            <img src="/logoLight.PNG" alt="THE FACE Mascot" className="w-full h-auto object-contain" />
        
          </motion.div>
        </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="w-full bg-brand-navy/80 backdrop-blur-md border-t border-white/10 py-6 hidden md:block relative z-20 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex justify-around items-center">
          <div className="text-center" ref={cupsRef}>
            <div className="text-3xl font-heading font-bold text-brand-primary">{cupsCount}+</div>
            <div className="text-sm font-body text-gray-400 uppercase tracking-wide">{t('stats_cups')}</div>
          </div>
          <div className="text-center" ref={timeRef}>
            <div className="text-3xl font-heading font-bold text-brand-primary">{timeCount}</div>
            <div className="text-sm font-body text-gray-400 uppercase tracking-wide">{t('stats_prep')}</div>
          </div>
          <div className="text-center" ref={consistRef}>
            <div className="text-3xl font-heading font-bold text-brand-primary">{consistCount}%</div>
            <div className="text-sm font-body text-gray-400 uppercase tracking-wide">{t('stats_consist')}</div>
          </div>
          <div className="text-center" ref={hoursRef}>
            <div className="text-3xl font-heading font-bold text-brand-primary">{hoursCount}</div>
            <div className="text-sm font-body text-gray-400 uppercase tracking-wide">{t('stats_op')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
