import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LinkIcon, ChevronDown, Sun, Moon, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const moreRef = useRef(null);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isHome = location.pathname === '/';

  // Helper close function
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? (isDark ? 'bg-bg-main/80' : 'bg-white/80') + ' backdrop-blur-md border-b border-glass-border py-4' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 max-w-[1400px] flex justify-between items-center relative">
          {/* Stylized Logo on the Far Left */}
          <Link to="/" className={`flex items-center justify-center w-10 h-10 ${isDark ? 'text-white' : 'text-slate-900'}`} onClick={closeMobileMenu}>
            <span className="font-playfair text-3xl italic font-bold tracking-tighter" style={{ textShadow: "0 0 10px rgba(255,255,255,0.3)" }}>
              PP
            </span>
          </Link>
          
          {/* Desktop Centered Pill Navigation */}
          <div className="hidden md:flex gap-6 lg:gap-8 items-center bg-glass-bg backdrop-blur-xl border border-glass-border px-6 py-2.5 rounded-full absolute left-1/2 -translate-x-1/2">
            {['About', 'Skills', 'Projects'].map((item) => (
               <a 
                key={item} 
                href={isHome ? `#${item.toLowerCase()}` : `/#${item.toLowerCase()}`} 
                className={`text-sm font-medium transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {item}
              </a>
            ))}
            
            {/* More Dropdown */}
            <div className="relative" ref={moreRef}>
              <button 
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${isMoreOpen ? (isDark ? 'text-white' : 'text-slate-900') : (isDark ? 'text-gray-300 hover:text-white' : 'text-slate-600 hover:text-slate-900')}`}
              >
                More <ChevronDown size={14} className={`transition-transform duration-300 ${isMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isMoreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className={`absolute top-full mt-4 -right-16 w-72 glass p-2 rounded-2xl shadow-2xl border border-glass-border overflow-hidden ${isDark ? 'bg-[#111115]' : 'bg-white shadow-xl'}`}
                  >
                    <div className="px-3 py-2 text-xs font-semibold text-gray-400 mb-1">
                      Navigation
                    </div>
                    
                    <Link 
                      to="/links" 
                      onClick={() => setIsMoreOpen(false)}
                      className={`flex items-center justify-between p-3 rounded-xl transition-all group cursor-pointer ${isDark ? 'hover:bg-glass-bg/80' : 'hover:bg-slate-100'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-[#2a2a35] text-[#8a2be2] transition-colors">
                          <LinkIcon size={18} />
                        </div>
                        <div>
                          <div className={`text-sm font-semibold ${isDark ? 'text-gray-200 group-hover:text-white' : 'text-slate-800 group-hover:text-slate-900'}`}>Links</div>
                          <div className={`text-xs flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            All my links are here <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-500/10 text-red-400 font-medium">New</span>
                          </div>
                        </div>
                      </div>
                      <ChevronDown size={16} className="-rotate-90 text-gray-600 group-hover:text-gray-400 transition-colors" />
                    </Link>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Book a Call + Theme Toggle */}
            <div className="flex items-center gap-2 ml-2">
              <Link 
                to="/booking" 
                className={`text-sm font-medium px-4 py-1.5 rounded-full transition-colors ${isDark ? 'text-white bg-glass-border hover:bg-white hover:text-black' : 'text-white bg-slate-900 hover:bg-brand-purple hover:text-white shadow-md'}`}
              >
                Book a Call
              </Link>

              {/* Theme Toggle Button */}
              <motion.button
                onClick={toggleTheme}
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.1 }}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="relative w-8 h-8 flex items-center justify-center rounded-full border border-glass-border bg-glass-bg backdrop-blur-md overflow-hidden transition-colors hover:border-white/30"
                style={{ flexShrink: 0 }}
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.span
                      key="sun"
                      initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="absolute text-yellow-300"
                    >
                      <Sun size={15} strokeWidth={2} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="absolute text-blue-300"
                    >
                      <Moon size={15} strokeWidth={2} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Mobile Actions (Theme Toggle & Menu Toggle) */}
          <div className="flex md:hidden items-center gap-3">
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.85 }}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="relative w-9 h-9 flex items-center justify-center rounded-full border border-glass-border bg-glass-bg backdrop-blur-md overflow-hidden transition-colors"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.span
                    key="sun-mobile"
                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    transition={{ duration: 0.25 }}
                    className="absolute text-yellow-300"
                  >
                    <Sun size={16} strokeWidth={2} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon-mobile"
                    initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    transition={{ duration: 0.25 }}
                    className="absolute text-blue-300"
                  >
                    <Moon size={16} strokeWidth={2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-full border border-glass-border backdrop-blur-md ${isDark ? 'bg-glass-bg text-white' : 'bg-white/50 text-slate-900'} transition-colors`}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
            className={`fixed inset-0 z-40 md:hidden pt-24 px-6 pb-6 flex flex-col ${isDark ? 'bg-[#0a0a0a]/95 backdrop-blur-xl' : 'bg-white/98 backdrop-blur-xl'}`}
          >
            <div className="flex flex-col mb-8 gap-2">
              {['About', 'Skills', 'Projects'].map((item) => (
                <a 
                  key={item} 
                  href={isHome ? `#${item.toLowerCase()}` : `/#${item.toLowerCase()}`} 
                  onClick={closeMobileMenu}
                  className={`text-2xl font-bold py-4 border-b ${isDark ? 'text-white border-white/10' : 'text-slate-900 border-black/10'}`}
                >
                  {item}
                </a>
              ))}
              
              <Link 
                to="/links" 
                onClick={closeMobileMenu}
                className={`flex items-center justify-between py-4 border-b ${isDark ? 'border-white/10' : 'border-black/10'}`}
              >
                <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Links</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-500 font-bold uppercase tracking-wider">New</span>
              </Link>
            </div>
            
            <div className="mt-auto flex flex-col gap-4">
              <Link 
                 to="/booking" 
                 onClick={closeMobileMenu}
                 className={`w-full py-4 rounded-xl text-center font-bold text-lg transition-colors ${isDark ? 'bg-white text-black' : 'bg-slate-900 text-white'}`}
              >
                Book a Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;

