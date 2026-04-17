import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube, FaEnvelope } from 'react-icons/fa';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const LinksPage = () => {
  const { isDark } = useTheme();
  const links = [
    {
      name: 'GitHub',
      username: '@Purnansh29',
      icon: <FaGithub size={24} />,
      url: 'https://github.com/Purnansh29'
    },
    {
      name: 'LinkedIn',
      username: '@purnansh-patel',
      icon: <FaLinkedin size={24} />,
      url: 'https://www.linkedin.com/in/purnansh-patel-3b399a397/'
    },
    {
      name: 'X (Twitter)',
      username: '@PurnanshP40661',
      icon: <FaTwitter size={24} />,
      url: 'https://x.com/PurnanshP40661'
    },
    {
      name: 'YouTube',
      username: '@PurnanshPatel1010',
      icon: <FaYoutube size={24} />,
      url: 'https://www.youtube.com/@PurnanshPatel1010'
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 flex flex-col items-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center w-full max-w-3xl"
      >
        {/* Profile Pic */}
        <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden mb-6 border-2 border-glass-border relative z-10 box-content">
          <img 
            src="/images/profile.jpg" 
            alt="Purnansh Patel" 
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = "https://via.placeholder.com/150/0a0a0f/00f0ff?text=PP"; }}
          />
        </div>

        {/* Name */}
        <h1 className={`text-3xl md:text-4xl font-outfit font-bold mb-4 z-10 relative ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Purnansh Patel
        </h1>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 z-10 relative">
          <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-red-500/10 text-red-500 border border-red-500/20">
            Developer
          </span>
          <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-green-500/10 text-green-500 border border-green-500/20">
            Freelancer
          </span>
          <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-purple-500/10 text-purple-500 border border-purple-500/20">
            Software Engineer
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 z-10 relative">
          <Link to="/" className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-colors shadow-lg ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
            Website <ExternalLink size={18} />
          </Link>
          <a href="mailto:patelpurnansh10@gmail.com" className={`flex items-center gap-2 px-6 py-3 rounded-full transition-colors border ${isDark ? 'glass bg-[#111115] border-glass-border hover:border-brand-cyan text-white' : 'bg-white shadow-md border-gray-200 hover:border-brand-cyan text-slate-700'}`}>
            <FaEnvelope size={18} /> patelpurnansh10@gmail.com
          </a>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full z-10 relative">
          {links.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`p-5 rounded-2xl flex items-center justify-between hover:border-brand-cyan/50 transition-all group border ${isDark ? 'glass bg-[#111115] border-glass-border/40 hover:bg-glass-bg/50' : 'bg-white shadow-xl border-gray-100 hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl transition-colors group-hover:text-brand-cyan ${isDark ? 'bg-bg-main/50 text-gray-300' : 'bg-gray-100 text-slate-600'}`}>
                  {link.icon}
                </div>
                <div>
                  <h3 className={`font-semibold transition-colors group-hover:text-brand-cyan ${isDark ? 'text-white' : 'text-slate-900'}`}>{link.name}</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>{link.username}</p>
                </div>
              </div>
              <div className={`transition-colors ${isDark ? 'text-gray-500 group-hover:text-white' : 'text-slate-400 group-hover:text-slate-900'}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LinksPage;
