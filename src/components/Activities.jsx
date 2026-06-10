import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function Activities() {
  const { t } = useLanguage();

  const activities = [
    { title: t('act_1_title'), desc: t('act_1_desc'), img: '/assets/draw_coffee.png' },
    { title: t('act_2_title'), desc: t('act_2_desc'), img: '/assets/football_bench.png' },
    { title: t('act_3_title'), desc: t('act_3_desc'), img: '/assets/timer_giveaway.png' },
  ];

  return (
    <section id="activities" className="py-24 bg-brand-navy text-white relative overflow-hidden">
      {/* Background Animated Glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00ffff]/10 rounded-full blur-[150px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl font-heading font-black mb-6 tracking-tight drop-shadow-lg"
          >
            {t('act_title_1')} <span className="text-[#00ffff]">{t('act_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 font-body max-w-3xl mx-auto leading-relaxed"
          >
            {t('act_desc')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {activities.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="relative group cursor-pointer"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-brand-primary to-[#00ffff] rounded-3xl opacity-0 group-hover:opacity-30 blur transition duration-500" style={{ willChange: 'opacity' }}></div>
              
              <div className="relative bg-[#051126] border border-white/10 rounded-3xl h-full flex flex-col group-hover:border-[#00ffff]/50 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_10px_40px_rgba(0,255,255,0.15)] overflow-hidden">
                
                {/* Image Section */}
                <div className="w-full h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051126] to-transparent z-10" />
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="p-8 relative z-20 flex-1 flex flex-col justify-end -mt-10">
                  <h3 className="text-2xl font-bold font-heading mb-3 text-white group-hover:text-[#00ffff] transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-400 font-body leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
