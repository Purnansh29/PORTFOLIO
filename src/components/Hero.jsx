import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import StarryBackground from './StarryBackground';
import { useTheme } from '../context/ThemeContext';
import heroImage from '../assets/profile.jpg';

const Hero = () => {
  const { isDark } = useTheme();

  const socialLinks = [
    { icon: <FaLinkedin size={22} />, url: "https://www.linkedin.com/in/purnansh-patel-3b399a397/", label: "LinkedIn", color: "hover:text-[#0A66C2] dark:hover:text-[#3b82f6]" },
    { icon: <FaGithub size={22} />, url: "https://github.com/Purnansh29", label: "GitHub", color: "hover:text-black dark:hover:text-white" },
    { icon: <SiLeetcode size={22} />, url: "https://leetcode.com/u/5Xm4vtaScz/", label: "LeetCode", color: "hover:text-[#FFA116]" },
    { icon: <FaXTwitter size={22} />, url: "https://x.com/PurnanshP40661", label: "Twitter", color: "hover:text-black dark:hover:text-white" }
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden z-10 w-full transition-colors duration-500">
      <StarryBackground />

      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        
        {/* Top Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${isDark ? 'border-white/10 bg-black/40' : 'border-black/5 bg-white/60'} backdrop-blur-md mb-8`}
        >
          <span className="px-2 py-0.5 rounded-full bg-red-600 text-[10px] font-bold text-white uppercase tracking-wider">
            New
          </span>
          <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Portfolio is live!
          </span>
          <FaArrowRight className={`${isDark ? 'text-gray-400' : 'text-gray-500'} text-xs ml-1`} />
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="flex justify-center mb-8"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            {/* Background Glow */}
            <div className={`absolute -inset-2 rounded-full blur-xl opacity-50 ${isDark ? 'bg-red-500/20' : 'bg-red-500/20'} animate-pulse`} />
            
            {/* Rotating border rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className={`absolute -inset-2 rounded-full border-2 border-dashed ${isDark ? 'border-red-500/30' : 'border-red-500/50'}`}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className={`absolute -inset-4 rounded-full border border-dotted ${isDark ? 'border-gray-600/50' : 'border-gray-400/50'}`}
            />

            {/* Image Container */}
            <div className={`relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 ${isDark ? 'border-[#0a0a0a]' : 'border-white'} shadow-2xl z-10 box-border`}>
              <img 
                src={heroImage} 
                alt="Purnansh Patel" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating badge/dot */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute bottom-2 right-2 md:bottom-3 md:right-3 w-4 h-4 bg-green-500 rounded-full border-2 ${isDark ? 'border-[#0a0a0a]' : 'border-white'} z-20 shadow-[0_0_10px_rgba(34,197,94,0.6)]`}
              title="Available for work"
            />
          </motion.div>
        </motion.div>

        {/* Main Headings */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className={`text-4xl md:text-6xl lg:text-[70px] font-outfit font-bold ${isDark ? 'text-white' : 'text-slate-900'} leading-[1.1] mb-6 tracking-tight max-w-3xl mx-auto`}>
            I design and build products that <br className="hidden md:block" />
            <span className={`font-playfair italic font-normal lowercase ${isDark ? 'text-white' : 'text-slate-900'}`}>deliver </span>
            <span className={`font-playfair italic font-normal ${isDark ? 'text-white' : 'text-slate-900'}`}>real impact</span>
          </h1>
          
          <div className="flex flex-col items-center gap-3 mb-10">
            <h2 className={`text-xl md:text-2xl ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Hello, I'm <span className={`${isDark ? 'text-white' : 'text-slate-900'} font-semibold`}>Purnansh Patel</span>
            </h2>
            <div className="px-4 py-1.5 rounded-md bg-red-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(239,68,68,0.4)]">
              Software Developer
            </div>
          </div>
        </motion.div>
        
        {/* Actions Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a 
            href="#contact" 
            className={`flex items-center gap-2 pl-6 pr-4 py-3 rounded-full border transition-all group backdrop-blur-sm font-medium
              ${isDark 
                ? 'border-white/10 bg-white/5 hover:bg-white/10 text-white' 
                : 'border-black/10 bg-black/5 hover:bg-black/10 text-slate-900'}`}
          >
            Let's Connect 
            <div className={`ml-1 p-1.5 rounded-full group-hover:scale-110 transition-transform ${isDark ? 'bg-white text-black' : 'bg-slate-900 text-white'}`}>
              <FaArrowRight size={12} className="-rotate-45" />
            </div>
          </a>
          
          <a 
            href="mailto:patelpurnansh10@gmail.com" 
            className={`flex items-center gap-2 transition-colors text-sm font-medium ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-slate-900'}`}
          >
            <FaEnvelope size={16} /> patelpurnansh10@gmail.com
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-5 mt-8"
        >
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={`p-3 rounded-full border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg
                ${isDark 
                  ? `border-white/10 bg-white/5 text-gray-400 ${link.color}` 
                  : `border-black/5 bg-black/5 text-gray-600 ${link.color}`}`}
            >
              {link.icon}
            </a>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;

