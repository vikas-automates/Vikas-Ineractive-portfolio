import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { RESUME } from '../data';

// The three results that matter most, shown above the fold as proof.
// The full detail lives in the experience section.
const PROOF = RESUME.achievements.slice(0, 3);

export const Hero = () => {
  return (
    // Shorter than a full screen so the next section peeks in and the
    // visitor can see there is work below without hunting for it.
    <div className="relative min-h-[85vh] w-full flex flex-col justify-center items-center overflow-hidden pt-24 pb-20">

      {/* Background Ambient Glow */}
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] max-w-full bg-primary/20 rounded-full blur-[120px] pointer-events-none opacity-50 animate-pulse" />

      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 rounded-full border border-primary/40 bg-black text-sm font-medium text-white mb-6 backdrop-blur-md">
            QA Automation Analyst · AI Agents &amp; MCP
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Vikas Kumar
        </motion.h1>

        <motion.p
          className="text-xl md:text-3xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          I build AI agent workflows and MCP tools, with the testing discipline that makes them reliable.
        </motion.p>

        <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.6, delay: 0.3 }}
             className="mt-10 flex justify-center gap-4"
        >
            <a
                href="#projects"
                className="bg-white text-black hover:bg-gray-200 px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105"
            >
                View Work
            </a>
             <a
                href="https://www.linkedin.com/in/vikas-automates/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded-full font-medium transition-all backdrop-blur-sm"
            >
                LinkedIn
            </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-3 gap-4 sm:gap-10 max-w-2xl mx-auto"
        >
          {PROOF.map((item) => (
            <div key={item.title} className="flex flex-col-reverse items-center">
              <dt className="text-xs sm:text-sm text-text-secondary mt-1">{item.title}</dt>
              <dd className="text-xl sm:text-3xl font-bold text-white tracking-tight">{item.figure}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/30 hover:text-white/60 transition-colors cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} aria-hidden="true" />
      </motion.a>
    </div>
  );
};
