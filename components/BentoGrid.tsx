import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Layers, GitBranch, Award, Timer } from 'lucide-react';
import { RESUME } from '../data';

const icons: Record<string, React.ReactNode> = {
  'Shorter Testing Cycle': <Timer size={24} className="text-primary" />,
  'Leaner Pipelines': <GitBranch size={24} className="text-green-400" />,
  'Efficiency Boost': <Zap size={24} className="text-yellow-400" />,
  'Velocity Increase': <Cpu size={24} className="text-purple-400" />,
  'Regression Cut': <Layers size={24} className="text-green-400" />,
  'Test Migration': <GitBranch size={24} className="text-purple-400" />,
};

export const BentoGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">

      {/* Skills - Large Card */}
      <motion.div
        className="md:col-span-2 row-span-2 glass-panel rounded-3xl p-6 md:p-8 flex flex-col relative overflow-hidden group"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
      >
        <div className="relative z-10 flex flex-col h-full">
          <h3 className="text-2xl font-bold mb-2">Skills</h3>
          <p className="text-text-secondary mb-8 max-w-md">
            Tools I use in production, grouped by what they're for.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {RESUME.skills.map((group) => (
              <div key={group.name}>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-blue-300 mb-3">{group.name}</h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-text"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all duration-500" />
      </motion.div>

      {/* Certifications - Tall Card */}
      <motion.div
        className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between group"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <div aria-hidden="true" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-4 text-white">
            <Award size={20} />
          </div>
          <h3 className="text-xl font-bold mb-4">Certifications</h3>
          <ul className="space-y-4">
            {RESUME.certifications.slice(0, 3).map((cert) => (
              <li key={cert.name} className="border-l-2 border-white/10 pl-3">
                <div className="text-sm font-semibold text-white">{cert.name}</div>
                <div className="text-xs text-text-secondary">{cert.issuer}</div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Stats Cards */}
      {RESUME.achievements.slice(0, 4).map((ach) => (
        <motion.div
          key={ach.title}
          className="relative glass-panel rounded-3xl p-6 flex flex-col justify-between group overflow-hidden"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div aria-hidden="true" className="absolute top-0 right-0 p-6 opacity-50 group-hover:opacity-100 transition-opacity">
            {icons[ach.title] ?? <Award />}
          </div>
          <div className="mt-8">
            <h4 className="text-3xl font-bold text-white mb-2 tracking-tight">
              {ach.figure}
            </h4>
            <div className="text-sm font-medium text-text-secondary uppercase tracking-wider">{ach.title}</div>
            {/* Always visible: hover-only text is invisible on touch screens and to keyboard users. */}
            <p className="text-sm text-text-secondary mt-2">{ach.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
