import React from 'react';
import { RESUME } from '../data';

// Skills only. Results live in the hero and the experience section, and
// certifications have their own block, so nothing here repeats them.
export const BentoGrid = () => {
  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-2">Skills</h3>
        <p className="text-text-secondary mb-8 max-w-md">
          Tools I use in production, grouped by what they're for.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <div aria-hidden="true" className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
    </div>
  );
};
