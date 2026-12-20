import React from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { RESUME } from '../data';

export const Projects = () => {
  return (
    <div className="space-y-10">
      {RESUME.projects.map((project, idx) => (
        <motion.article
          key={project.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: idx * 0.1 }}
          className="glass-panel rounded-3xl p-6 md:p-10 grid gap-8 md:grid-cols-5"
        >
          <div className={project.image ? 'md:col-span-3' : 'md:col-span-5'}>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{project.name}</h3>
            <p className="text-text-secondary leading-relaxed mb-6">{project.summary}</p>

            <ul className="space-y-3 mb-6">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text-secondary">
                  <span aria-hidden="true" className="block mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2 rounded-full text-sm font-medium transition-colors"
            >
              <Github size={16} aria-hidden="true" />
              View code<span className="sr-only"> for {project.name} on GitHub (opens in a new tab)</span>
            </a>
          </div>

          {project.image && (
            <div className="md:col-span-2 flex items-center">
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={780}
                height={643}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border border-white/10"
              />
            </div>
          )}
        </motion.article>
      ))}
    </div>
  );
};
