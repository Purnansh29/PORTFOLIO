import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { isDark } = useTheme();

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-4">
            About <span className="bg-gradient-to-r from-[#724B48] to-brand-purple bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#724B48] to-brand-purple rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`flex-1 space-y-6 text-lg leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-700'}`}
          >
            <p>
              I am a dedicated Computer Science student and <strong className={`${isDark ? 'text-white' : 'text-slate-900'} font-medium`}>Frontend Developer</strong> focused on building secure, scalable, and user-focused web applications.
            </p>
            <p>
              My journey started with a simple curiosity about how websites work, which quickly turned into a passion for software engineering. I enjoy learning modern tools, participating in hackathons, and applying creative problem-solving to deliver products that are practical, reliable, and user-friendly.
            </p>
            <p>
              I prefer clear priorities, frequent check-ins, and shipping in small iterations. My goal is to combine clean code, thoughtful design, and technical depth to create meaningful digital experiences.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className={`glass p-8 relative overflow-hidden group hover:border-brand-purple transition-all duration-300 ${!isDark && 'shadow-xl'}`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/10 rounded-full blur-3xl group-hover:bg-brand-purple/20 transition-colors duration-500"></div>
              <h3 className={`text-2xl font-outfit font-semibold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Quick Facts</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
                  <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>Based in India</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
                  <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>Actively building side projects</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
                  <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>Available for freelance/internships</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
                  <span className={isDark ? 'text-gray-300' : 'text-slate-700'}>Continuous learner</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
