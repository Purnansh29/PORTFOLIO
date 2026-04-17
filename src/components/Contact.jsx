import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { useTheme } from '../context/ThemeContext';

const Contact = () => {
  const { isDark } = useTheme();
  const form = useRef();
  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: ''
  });

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: false, message: '' });

    // EMAILJS SERVICE_ID, TEMPLATE_ID, AND PUBLIC_KEY
    const SERVICE_ID = 'service_5kfvvca';
    const TEMPLATE_ID = 'template_94h9nmb';
    const PUBLIC_KEY = 'Klp-OSQ0lBRe2f12R';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          setStatus({
            submitting: false,
            success: true,
            error: false,
            message: 'Message sent successfully! I will get back to you soon.'
          });
          form.current.reset();
      }, (error) => {
          console.log(error.text);
          setStatus({
            submitting: false,
            success: false,
            error: true,
            message: 'Failed to send message. Please try again later.'
          });
      });
  };
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-5">
            Get in <span className="bg-gradient-to-r from-[#724B48] to-brand-purple bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#724B48] to-brand-purple rounded-full mx-auto"></div>
          <p className={`mt-6 max-w-xl mx-auto ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Have a question or want to work together? Feel free to reach out to me below.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className={`p-6 flex items-start gap-4 hover:border-brand-cyan transition-colors ${isDark ? 'glass' : 'bg-white shadow-xl border border-gray-100 rounded-2xl'}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-brand-cyan shrink-0 ${isDark ? 'bg-white/5' : 'bg-brand-cyan/10'}`}>
                <Mail size={24} />
              </div>
              <div>
                <h4 className={`font-semibold text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Email</h4>
                <a href="mailto:patelpurnansh1010@gmail.com" className={`transition-colors ${isDark ? 'text-gray-400 hover:text-brand-cyan' : 'text-slate-600 hover:text-brand-cyan'}`}>patelpurnansh1010@gmail.com</a>
              </div>
            </div>

            <div className={`p-6 flex items-start gap-4 hover:border-brand-purple transition-colors ${isDark ? 'glass' : 'bg-white shadow-xl border border-gray-100 rounded-2xl'}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-brand-purple shrink-0 ${isDark ? 'bg-white/5' : 'bg-brand-purple/10'}`}>
                <Phone size={24} />
              </div>
              <div>
                <h4 className={`font-semibold text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Mobile</h4>
                <a href="tel:+919274198483" className={`transition-colors ${isDark ? 'text-gray-400 hover:text-brand-purple' : 'text-slate-600 hover:text-brand-purple'}`}>+91 9274198483</a>
              </div>
            </div>
            
            <div className={`mt-8 pt-8 border-t ${isDark ? 'border-glass-border' : 'border-gray-200'}`}>
              <h4 className={`font-semibold mb-6 text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>Connect with me</h4>
              <div className="flex gap-4">
                <a href="https://github.com/patelpurnansh10-cg" target="_blank" rel="noreferrer" className={`p-4 rounded-xl hover:bg-white hover:text-bg-main transition-all ${isDark ? 'glass' : 'bg-white shadow-md border border-gray-200 text-slate-700'}`}>
                  <FaGithub size={24} />
                </a>
                <a href="https://www.linkedin.com/in/purnansh-patel-3b399a397/" target="_blank" rel="noreferrer" className={`p-4 rounded-xl hover:bg-brand-cyan hover:text-bg-main transition-all ${isDark ? 'glass' : 'bg-white shadow-md border border-gray-200 text-slate-700'}`}>
                  <FaLinkedin size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-[1.5]"
          >
            <form ref={form} className={`p-8 space-y-6 ${isDark ? 'glass' : 'bg-white shadow-2xl border border-gray-100 rounded-3xl'}`} onSubmit={sendEmail}>
              <h3 className={`text-2xl font-outfit font-semibold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Send Me A Message</h3>
              
              {/* Feedback Message */}
              {status.message && (
                <div className={`p-4 rounded-lg flex items-center gap-3 ${status.success ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                  {status.success ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                  <p className="text-sm font-medium">{status.message}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Your Name</label>
                  <input 
                    type="text" 
                    name="from_name"
                    required
                    placeholder="John Doe" 
                    className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors ${isDark ? 'bg-bg-main/50 border border-glass-border text-white' : 'bg-gray-50 border border-gray-200 text-slate-900'}`} 
                  />
                </div>
                <div className="space-y-2">
                  <label className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Your Email</label>
                  <input 
                    type="email" 
                    name="from_email"
                    required
                    placeholder="john@example.com" 
                    className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:border-brand-purple transition-colors ${isDark ? 'bg-bg-main/50 border border-glass-border text-white' : 'bg-gray-50 border border-gray-200 text-slate-900'}`} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Message</label>
                <textarea 
                  name="message"
                  required
                  rows="5" 
                  placeholder="How can I help you?" 
                  className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors resize-none ${isDark ? 'bg-bg-main/50 border border-glass-border text-white' : 'bg-gray-50 border border-gray-200 text-slate-900'}`}
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={status.submitting}
                className={`w-full bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold py-4 rounded-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 ${status.submitting ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
              >
                {status.submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
