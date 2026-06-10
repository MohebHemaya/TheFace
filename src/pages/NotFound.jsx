import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCpu } from 'react-icons/fi';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-brand-navy flex items-center justify-center relative overflow-hidden">
      {/* Dynamic Glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 text-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 relative inline-block"
        >
          <div className="w-32 h-32 mx-auto bg-[#000a1b] border-4 border-[#00ffff]/30 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.2)]">
            <FiCpu className="text-6xl text-[#00ffff] animate-pulse" />
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-7xl md:text-9xl font-heading font-black text-white mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        >
          {t('not_found_title')}
        </motion.h1>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-3xl font-heading text-brand-primary mb-6"
        >
          {t('not_found_subtitle')}
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 font-body text-lg mb-10 max-w-md mx-auto"
        >
          {t('not_found_desc')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link 
            to="/" 
            className="inline-block px-8 py-4 bg-gradient-to-r from-brand-primary to-[#00ffff] text-brand-navy font-heading font-bold text-lg rounded-xl hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] transition-all duration-300"
          >
            {t('not_found_btn')}
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
