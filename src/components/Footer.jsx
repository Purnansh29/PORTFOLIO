import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { isDark } = useTheme();

  return (
    <footer className={`py-8 border-t mt-20 ${isDark ? 'border-glass-border bg-bg-main/80' : 'border-gray-200 bg-white/80'}`}>
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div className={`font-outfit text-xl font-bold tracking-tighter ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <span className="gradient-text">Purnansh</span>.
        </div>
        <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
          &copy; {new Date().getFullYear()} Purnansh Patel. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
export default Footer;
