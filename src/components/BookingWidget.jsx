import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGlobeAmericas, FaVideo, FaClock, FaChevronLeft, FaChevronRight, FaCalendarCheck } from 'react-icons/fa';
import heroImg from '../assets/hero.png';
import { useTheme } from '../context/ThemeContext';

const BookingWidget = () => {
  const { isDark } = useTheme();
  const [selectedDate, setSelectedDate] = useState(8);
  const [selectedTime, setSelectedTime] = useState(null);
  const [hoveredDate, setHoveredDate] = useState(null);

  const times = [
    '12:00pm', '12:30pm', '1:00pm', '1:30pm', 
    '2:00pm', '2:30pm', '3:00pm', '3:30pm', '4:00pm'
  ];

  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="relative group mb-20 w-full max-w-5xl">
      {/* Animated Glowing Border Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-cyan rounded-[34px] opacity-20 group-hover:opacity-60 blur-md transition-opacity duration-1000 animate-gradient-xy"></div>
      
      {/* Outer Border wrapper for ultra-thin crisp edge */}
      <div className={`absolute inset-0 rounded-[32px] border z-0 ${isDark ? 'border-white/10' : 'border-gray-200'}`}></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`relative z-10 w-full backdrop-blur-2xl rounded-[32px] overflow-hidden flex flex-col md:flex-row min-h-[500px] ${isDark ? 'bg-[#0a0a0c]/80' : 'bg-white/90 shadow-2xl'}`}
      >
        {/* Left Section: Info */}
        <div className={`w-full md:w-1/3 p-10 flex flex-col justify-between relative overflow-hidden border-r ${isDark ? 'border-white/5' : 'border-gray-200'}`}>
          {/* Subtle background glow inside left panel */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-purple/10 to-transparent pointer-events-none"></div>

          <motion.div variants={itemVariants} className="flex flex-col gap-6 relative z-10">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 bg-brand-cyan/20 animate-pulse rounded-full blur-xl"></div>
              <img 
                src={heroImg} 
                alt="Profile" 
                className={`relative w-full h-full rounded-full object-cover border-2 shadow-lg ${isDark ? 'border-white/20' : 'border-gray-200'}`}
              />
            </div>
            <div>
              <h3 className={`font-medium tracking-widest text-xs uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Creative Engineer</h3>
              <h2 className={`text-3xl font-outfit font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>30 Min Meeting</h2>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Book a session to discuss product design, full-stack development, or collaboration.</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className={`flex flex-col gap-5 text-sm mt-10 relative z-10 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
            <div className="flex items-center gap-4 group/item">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors border ${isDark ? 'bg-white/5 group-hover/item:bg-white/10 border-white/5' : 'bg-gray-100 group-hover/item:bg-gray-200 border-gray-200'}`}>
                <FaClock className="text-brand-cyan" />
              </div>
              <span className="font-medium">30 Minutes</span>
            </div>
            <div className="flex items-center gap-4 group/item">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors border ${isDark ? 'bg-white/5 group-hover/item:bg-white/10 border-white/5' : 'bg-gray-100 group-hover/item:bg-gray-200 border-gray-200'}`}>
                <FaVideo className="text-brand-purple" />
              </div>
              <span className="font-medium">Google Meet</span>
            </div>
            <div className="flex items-center gap-4 group/item cursor-pointer">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors border ${isDark ? 'bg-white/5 group-hover/item:bg-white/10 border-white/5' : 'bg-gray-100 group-hover/item:bg-gray-200 border-gray-200'}`}>
                <FaGlobeAmericas className={`transition-colors ${isDark ? 'text-gray-400 group-hover/item:text-white' : 'text-slate-500 group-hover/item:text-slate-900'}`} />
              </div>
              <div className={`flex items-center gap-2 font-medium transition-colors ${isDark ? 'text-gray-400 group-hover/item:text-white' : 'text-slate-600 group-hover/item:text-slate-900'}`}>
                <span>Asia/Kolkata</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Middle Section: Calendar */}
        <div className={`w-full md:w-1/2 p-10 border-r bg-gradient-to-br from-transparent ${isDark ? 'border-white/5 to-white/[0.02]' : 'border-gray-200 to-black/[0.02]'}`}>
          <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
            <h3 className={`text-xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              April <span className="text-gray-500 font-medium">2026</span>
            </h3>
            <div className="flex gap-2">
              <button className={`w-8 h-8 rounded-full flex items-center justify-center transition-all border border-transparent ${isDark ? 'text-gray-500 hover:text-white hover:bg-white/10 hover:border-white/10' : 'text-slate-500 hover:text-slate-900 hover:bg-gray-100 hover:border-gray-200'}`}>
                <FaChevronLeft size={10} />
              </button>
              <button className={`w-8 h-8 rounded-full flex items-center justify-center transition-all border border-transparent ${isDark ? 'text-gray-500 hover:text-white hover:bg-white/10 hover:border-white/10' : 'text-slate-500 hover:text-slate-900 hover:bg-gray-100 hover:border-gray-200'}`}>
                <FaChevronRight size={10} />
              </button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-7 gap-2 mb-4">
            {weekDays.map(day => (
              <div key={day} className={`text-center text-[10px] tracking-wider font-bold py-2 ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                {day}
              </div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-7 gap-2">
            <div className="aspect-square"></div>
            <div className="aspect-square"></div>
            <div className="aspect-square"></div>
            
            {days.map(day => {
              const isSelected = selectedDate === day;
              const isToday = day === 8;
              const isHovered = hoveredDate === day;

              return (
                <button
                  key={day}
                  onMouseEnter={() => setHoveredDate(day)}
                  onMouseLeave={() => setHoveredDate(null)}
                  onClick={() => setSelectedDate(day)}
                  className={`relative aspect-square flex flex-col items-center justify-center rounded-xl text-sm font-medium transition-all duration-300
                    ${isSelected 
                      ? (isDark ? 'text-white shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105' : 'text-white shadow-lg scale-105') 
                      : (isDark ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-gray-100')}
                  `}
                >
                  {/* Selected state background */}
                  {isSelected && (
                    <motion.div 
                      layoutId="selectedDay"
                      className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/80 to-brand-purple/80 rounded-xl"
                      initial={false}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  {/* Today dot indicator */}
                  {(isToday && !isSelected) && (
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-brand-cyan rounded-full shadow-[0_0_8px_rgba(0,240,255,0.8)]"></div>
                  )}

                  <span className="relative z-10">{day}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Right Section: Time Slots */}
        <div className="w-full md:w-1/4 flex flex-col">
          <motion.div variants={itemVariants} className={`p-8 pb-4 flex items-center justify-between border-b ${isDark ? 'border-white/5' : 'border-gray-200'}`}>
            <h3 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <FaCalendarCheck className="text-brand-purple" />
              Wed {selectedDate < 10 ? `0${selectedDate}` : selectedDate}
            </h3>
          </motion.div>

          <div className="p-8 pt-4 flex-1 overflow-y-auto max-h-[420px] scrollbar-thin scrollbar-thumb-white/10 pr-6 gap-3 flex flex-col">
            <AnimatePresence>
              {times.map((time, i) => {
                const isSelectedTime = selectedTime === time;
                return (
                  <motion.button
                    key={time}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelectedTime(time)}
                    className={`relative w-full py-4 px-6 rounded-xl text-sm font-medium transition-all duration-300 overflow-hidden group/btn border
                      ${isSelectedTime 
                        ? (isDark ? 'text-black font-bold scale-[1.02]' : 'bg-slate-900 text-white font-bold scale-[1.02]') 
                        : (isDark ? 'bg-white/[0.03] border-white/5 text-gray-300 hover:border-brand-purple/50 hover:bg-white/5' : 'bg-gray-50 border-gray-200 text-slate-700 hover:border-brand-purple/50 hover:bg-gray-100')}
                    `}
                  >
                    {/* Selected state background */}
                    {isSelectedTime && isDark && (
                      <div className="absolute inset-0 bg-white"></div>
                    )}
                    
                    {/* Hover animated border effect */}
                    {!isSelectedTime && (
                      <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500">
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-purple to-transparent"></div>
                      </div>
                    )}

                    <span className="relative z-10">{time}</span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BookingWidget;
