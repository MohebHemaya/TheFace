import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    // Replace with your own Service ID, Template ID, and Public Key from EmailJS
    emailjs.send(
      'YOUR_SERVICE_ID', 
      'YOUR_TEMPLATE_ID', 
      formData, 
      'YOUR_PUBLIC_KEY'
    )
    .then(() => {
      setIsSubmitting(false);
      setStatusMessage('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    }, () => {
      setIsSubmitting(false);
      setStatusMessage('Failed to send the message, please try again.');
    });
  };

  return (
    <section id="contact" className="py-24 bg-brand-navy text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-black mb-3 text-white"
          >
            {t('contact_title_1')} <span className="text-brand-primary">{t('contact_title_2')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-xl font-body text-gray-400 uppercase tracking-widest"
          >
            {t('contact_subtitle')}
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary via-[#00ffff] to-brand-primary rounded-3xl opacity-20 group-hover:opacity-40 blur-md transition duration-1000 group-hover:duration-200 animate-pulse" style={{ willChange: 'opacity' }}></div>
          <div className="relative bg-[#000a1b]/80 border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <label className="block text-sm font-body text-gray-400 mb-2">{t('contact_name')}</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 transition-all shadow-inner hover:bg-white/10 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-body text-gray-400 mb-2">{t('contact_email')}</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 transition-all shadow-inner hover:bg-white/10 ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-body text-gray-400 mb-2">{t('contact_message')}</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 transition-all shadow-inner hover:bg-white/10 resize-none ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                ></textarea>
              </div>

              {statusMessage && (
                <div className="text-[#00ffff] font-body text-center bg-[#00ffff]/10 py-3 rounded-xl border border-[#00ffff]/20">
                  {statusMessage}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-brand-primary to-[#00ffff] hover:from-[#00ffff] hover:to-brand-primary text-brand-navy font-heading font-black text-lg py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(0,255,255,0.4)] hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] mt-4 disabled:opacity-50 hover:-translate-y-1"
              >
                {isSubmitting ? t('contact_sending') : t('contact_send')}
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
