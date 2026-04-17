import React from 'react';
import { motion } from 'framer-motion';
import { Award, Lock, Sparkles, Clock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Certificates = () => {
  const { isDark } = useTheme();

  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      {/* Background glow effects */}
      {isDark && (
        <>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-brand-purple/20 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] bg-brand-cyan/20 blur-[80px] rounded-full pointer-events-none"></div>
        </>
      )}

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-4">
            Upcoming <span className="bg-gradient-to-r from-[#724B48] to-brand-purple bg-clip-text text-transparent">Certificates</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#724B48] to-brand-purple rounded-full mx-auto"></div>
          <p className={`mt-6 max-w-2xl mx-auto text-lg ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            I am continuously expanding my skillset. Here are the professional certifications I am currently working towards.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`relative max-w-3xl w-full rounded-3xl p-1 md:p-1.5 overflow-hidden border ${
              isDark ? 'bg-gradient-to-br from-white/10 to-transparent border-white/5' : 'bg-gradient-to-br from-gray-200 to-transparent border-gray-200 shadow-xl'
            }`}
          >
            {/* Animated dashed background effect for the panel border */}
            <div className="absolute inset-0 z-0 opacity-30">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-purple/40 to-transparent translate-x-[-100%] animate-[shimmer_5s_infinite]"></div>
            </div>

            <div className={`relative z-10 rounded-[20px] md:rounded-[22px] p-8 md:p-12 text-center backdrop-blur-xl ${
              isDark ? 'bg-[#0f0f15]/90' : 'bg-white/90'
            }`}>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 relative"
              >
                <div className="absolute inset-0 bg-brand-purple opacity-20 blur-xl rounded-full"></div>
                <div className={`absolute inset-0 rounded-full border-2 border-dashed ${isDark ? 'border-brand-purple/50' : 'border-brand-purple/30'} flex items-center justify-center animate-[spin_20s_linear_infinite]`}>
                </div>
                <div className={`absolute inset-0 flex items-center justify-center`}>
                  <Lock size={36} className="text-brand-purple" />
                </div>
                
                {/* Floating elements */}
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: "linear" }} className="absolute -top-4 -right-2">
                  <div className="p-2 bg-gradient-to-br from-brand-cyan/20 to-transparent rounded-full backdrop-blur-sm border border-brand-cyan/30">
                    <Award size={18} className="text-brand-cyan" />
                  </div>
                </motion.div>
                <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 8, ease: "linear" }} className="absolute -bottom-2 -left-2 overflow-hidden shadow-lg rounded-full">
                  <div className={`p-1.5 backdrop-blur-md rounded-full border ${isDark ? 'bg-black/50 border-white/10' : 'bg-white/80 border-gray-200'}`}>
                    <Clock size={16} className="text-yellow-500" />
                  </div>
                </motion.div>
              </motion.div>

              <h3 className={`text-2xl md:text-3xl font-bold font-outfit mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Certifications Loading...
              </h3>
              
              <p className={`text-base md:text-lg max-w-xl mx-auto mb-8 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                Advanced credentials in modern web technologies are currently in progress. Stay tuned for exciting updates to my portfolio!
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border ${
                  isDark ? 'bg-white/5 border-white/10 text-brand-cyan' : 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan'
                }`}>
                  <Sparkles size={14} /> Fullstack Development
                </span>
                <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border ${
                  isDark ? 'bg-white/5 border-white/10 text-brand-purple' : 'bg-brand-purple/10 border-brand-purple/20 text-brand-purple'
                }`}>
                  <Sparkles size={14} /> Advanced UI/UX
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
