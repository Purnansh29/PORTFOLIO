import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import {
  SiHtml5, SiJavascript, SiReact, SiTailwindcss,
  SiNodedotjs, SiCplusplus, SiGit, SiGithub
} from 'react-icons/si';
import { FiCode, FiLayers, FiServer, FiCpu } from 'react-icons/fi';
import { BsLightbulb } from 'react-icons/bs';

const skillsData = [
  {
    category: 'Frontend',
    icon: <FiLayers size={22} />,
    accent: '#38bdf8',
    glow: 'rgba(56,189,248,0.15)',
    border: 'rgba(56,189,248,0.3)',
    skills: [
      { name: 'HTML5', icon: <SiHtml5 />, color: '#E34F26' },
      { name: 'CSS3', icon: <FiCode />, color: '#1572B6' },
      { name: 'JavaScript (ES6+)', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'React.js', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      { name: 'Responsive Design', icon: <FiCode />, color: '#a78bfa' },
      { name: 'UI/UX Basics', icon: <BsLightbulb />, color: '#f472b6' },
    ],
  },
  {
    category: 'Backend',
    icon: <FiServer size={22} />,
    accent: '#4ade80',
    glow: 'rgba(74,222,128,0.15)',
    border: 'rgba(74,222,128,0.3)',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
      { name: 'Express.js', icon: <FiServer />, color: '#aaaaaa' },
      { name: 'REST API', icon: <FiServer />, color: '#fb923c' },
      { name: 'CRUD Operations', icon: <FiCode />, color: '#a3e635' },
      { name: 'JSON Handling', icon: <FiCode />, color: '#facc15' },
      { name: 'Authentication', icon: <FiCode />, color: '#c084fc' },
    ],
  },
  {
    category: 'Problem Solving',
    icon: <FiCpu size={22} />,
    accent: '#f87171',
    glow: 'rgba(248,113,113,0.15)',
    border: 'rgba(248,113,113,0.3)',
    skills: [
      { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
      { name: 'Data Structures', icon: <FiCpu />, color: '#f87171' },
      { name: 'Algorithms', icon: <FiCode />, color: '#fb923c' },
      { name: 'Git', icon: <SiGit />, color: '#F05032' },
      { name: 'GitHub', icon: <SiGithub />, color: '#ffffff' },
      { name: 'LeetCode', icon: <FiCode />, color: '#FFA116' },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const chipVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.05, duration: 0.35, ease: 'easeOut' },
  }),
};

const Skills = () => {
  const { isDark } = useTheme();
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section
      id="skills"
      className={`py-28 relative overflow-hidden ${isDark ? 'bg-black/20' : 'bg-slate-50'}`}
    >
      {/* Decorative background orbs */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f87171 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className={`text-sm uppercase tracking-[0.25em] font-semibold mb-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            What I work with
          </p>
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-5">
            Technical{' '}
            <span className="bg-gradient-to-r from-[#724B48] to-brand-purple bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#724B48] to-brand-purple rounded-full mx-auto" />
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillsData.map((group) => (
            <motion.div
              key={group.category}
              variants={cardVariants}
              className="relative group rounded-3xl p-7 overflow-hidden transition-transform duration-300 hover:-translate-y-2"
              style={{
                background: isDark
                  ? 'rgba(255,255,255,0.03)'
                  : 'rgba(255,255,255,0.95)',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'}`,
                boxShadow: isDark
                  ? `0 0 0 1px rgba(255,255,255,0.04), 0 20px 60px rgba(0,0,0,0.3)`
                  : '0 8px 40px rgba(0,0,0,0.08)',
              }}
            >
              {/* Glow accent on hover */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at top left, ${group.glow}, transparent 70%)`,
                  border: `1px solid ${group.border}`,
                }}
              />

              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div
                  className="p-2.5 rounded-xl"
                  style={{
                    color: group.accent,
                    background: `${group.glow}`,
                    border: `1px solid ${group.border}`,
                  }}
                >
                  {group.icon}
                </div>
                <h3
                  className="text-lg font-bold tracking-tight"
                  style={{ color: isDark ? '#fff' : '#0f172a' }}
                >
                  {group.category}
                </h3>
              </div>

              {/* Divider */}
              <div
                className="h-px mb-6 relative z-10 rounded-full"
                style={{
                  background: isDark
                    ? 'rgba(255,255,255,0.07)'
                    : 'rgba(0,0,0,0.07)',
                }}
              />

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2.5 relative z-10">
                {group.skills.map((skill, i) => (
                  <motion.span
                    key={skill.name}
                    custom={i}
                    variants={chipVariants}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium cursor-default transition-all duration-200"
                    style={{
                      background:
                        hoveredSkill === skill.name
                          ? `${skill.color}22`
                          : isDark
                          ? 'rgba(255,255,255,0.05)'
                          : 'rgba(0,0,0,0.04)',
                      border:
                        hoveredSkill === skill.name
                          ? `1px solid ${skill.color}66`
                          : isDark
                          ? '1px solid rgba(255,255,255,0.08)'
                          : '1px solid rgba(0,0,0,0.08)',
                      color:
                        hoveredSkill === skill.name
                          ? skill.color
                          : isDark
                          ? 'rgba(255,255,255,0.7)'
                          : '#475569',
                      transform: hoveredSkill === skill.name ? 'scale(1.05)' : 'scale(1)',
                      boxShadow:
                        hoveredSkill === skill.name
                          ? `0 0 16px ${skill.color}33`
                          : 'none',
                    }}
                  >
                    <span
                      style={{
                        color: hoveredSkill === skill.name ? skill.color : 'inherit',
                        fontSize: '14px',
                      }}
                    >
                      {skill.icon}
                    </span>
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
