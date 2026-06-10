import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function RobotWorkflow() {
  const { t } = useLanguage();

  const workflowSteps = [
    { title: t('wf_1_title'), desc: t('wf_1_desc') },
    { title: t('wf_2_title'), desc: t('wf_2_desc') },
    { title: t('wf_3_title'), desc: t('wf_3_desc') },
    { title: t('wf_4_title'), desc: t('wf_4_desc') },
    { title: t('wf_5_title'), desc: t('wf_5_desc') }
  ];

  return (
    <section className="py-24 bg-brand-navy text-white relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-navy to-transparent z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-black mb-3"
          >
            {t('workflow_title_1')} <span className="text-brand-primary">{t('workflow_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl font-body text-gray-400 uppercase tracking-widest"
          >
            {t('workflow_subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {workflowSteps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative bg-[#051126] border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-brand-primary/50 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(1,143,252,0.2)] transition-all duration-300 group overflow-hidden"
              style={{ willChange: 'transform' }}
            >
              {/* Vibrant Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ willChange: 'opacity' }}></div>

              <div className="relative z-10">
                <div className="text-4xl font-black font-heading text-white/10 group-hover:text-brand-primary/50 mb-4 transition-colors duration-300 drop-shadow-md">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold font-body text-white mb-2 group-hover:text-brand-primary transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-400 font-body text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
