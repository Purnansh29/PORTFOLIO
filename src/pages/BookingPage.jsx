import React from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaCommentAlt } from 'react-icons/fa';
import StarryBackground from '../components/StarryBackground';
import BookingWidget from '../components/BookingWidget';
import heroImg from '../assets/hero.png';
import { useTheme } from '../context/ThemeContext';

const BookingPage = () => {
  const { isDark } = useTheme();
  return (
    <div className={`min-h-screen relative pt-24 pb-12 overflow-hidden transition-colors duration-500 ${isDark ? 'bg-bg-main' : 'bg-slate-50'}`}>
      <StarryBackground />
      
      {/* Ambient floating gradients */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 -left-10 w-[40vw] h-[40vw] bg-brand-cyan/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, -50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 1 }}
        className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-brand-purple/20 rounded-full blur-[120px] pointer-events-none z-0"
      />
      
      <div className="container mx-auto px-6 relative z-10 w-full max-w-7xl">
        {/* Header Section (Image 1 Style) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-24"
        >
          {/* Main Content Row */}
          <div className="flex flex-col lg:flex-row items-center justify-between w-full mb-12 gap-12">
            {/* Text Side */}
            <div className="flex-1 text-left">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs md:text-sm font-medium tracking-[0.3em] text-gray-400 mb-6 uppercase"
              >
                Schedule / Connect / Collaborate
              </motion.p>
              
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-8xl font-outfit font-extrabold leading-[1.05] tracking-tight"
              >
                <span className={`block uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>Book A</span>
                <span className={`block uppercase relative text-transparent bg-clip-text animate-shimmer bg-[length:200%_auto] ${isDark ? 'bg-gradient-to-r from-gray-600 via-white to-gray-600' : 'bg-gradient-to-r from-gray-300 via-slate-800 to-gray-300'}`}>Call</span>
                <span className={`block uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>With Me</span>
              </motion.h1>
            </div>

            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 0 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -15, 0],
              }}
              transition={{ 
                opacity: { delay: 0.4, duration: 0.8 },
                scale: { delay: 0.4, type: "spring", stiffness: 100 },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              className="relative w-64 h-64 md:w-96 md:h-96"
            >
              <motion.div 
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-full border border-white/10 blur-2xl bg-white/5"
              ></motion.div>
              <div className={`relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 p-2 backdrop-blur-sm ${isDark ? 'bg-black/40' : 'bg-white/40'}`}>
                <img 
                  src={heroImg} 
                  alt="Purnansh Patel" 
                  className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <div className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold shadow-xl transition-colors cursor-default ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
              <FaPhone className="rotate-90" />
              Book a Call
            </div>
            <button 
              onClick={() => {
                  window.location.href = '/#contact';
              }}
              className={`flex items-center gap-3 px-8 py-4 rounded-xl font-bold transition-all backdrop-blur-md border ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-white border-gray-200 text-slate-800 hover:bg-gray-50 shadow-md'}`}
            >
              <FaCommentAlt />
              Send a Message
            </button>
          </motion.div>
        </motion.div>

        {/* Booking Widget (Image 2 Style) */}
        <div className="flex justify-center">
            <BookingWidget />
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
