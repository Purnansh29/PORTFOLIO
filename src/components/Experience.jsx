import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const timelineData = [
  {
    year: "2024 - Present",
    title: "Started B.Tech in CS",
    description: "Began my deeper formalized education in Computer Science, focusing on algorithms, data structures, and modern software engineering practices."
  },
  {
    year: "2024",
    title: "Dived into React & Tailwind",
    description: "Expanded my frontend capabilities by learning React.js and Tailwind CSS, building responsive and fast web applications."
  },
  {
    year: "2023",
    title: "Started Web Development",
    description: "Focused heavily on active learning by building actual clones and functional web applications to solidify my programming basics with HTML, CSS, and JS."
  }
];

const Experience = () => {
  const { isDark } = useTheme();

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-4">
            Learning <span className="bg-gradient-to-r from-[#724B48] to-brand-purple bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#724B48] to-brand-purple rounded-full mx-auto md:mx-0"></div>
        </motion.div>

        <div className="relative border-l-2 border-brand-purple/30 ml-3 md:ml-6 mt-8">
          {timelineData.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="mb-12 ml-8 md:ml-12 relative"
            >
              {/* Timeline Dot */}
              <div className={`absolute -left-[41px] md:-left-[57px] top-1 h-5 w-5 border-2 border-brand-cyan rounded-full ring-4 ${isDark ? 'bg-bg-main ring-bg-main' : 'bg-white ring-white'}`}></div>
              
              <div className={`p-6 hover:border-brand-cyan hover:-translate-y-1 transition-all duration-300 ${isDark ? 'glass' : 'bg-white shadow-xl border border-gray-100 rounded-3xl'}`}>
                <span className="text-brand-cyan text-sm font-bold tracking-wider uppercase mb-2 block">{item.year}</span>
                <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                <p className={`leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
