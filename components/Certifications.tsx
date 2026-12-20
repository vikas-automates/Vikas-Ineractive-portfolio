import React from 'react';
import { RESUME } from '../data';
import { BadgeCheck, ExternalLink } from 'lucide-react';

// Certifications only. Results are shown once in the hero and in context in
// the experience section, so there is no separate achievements block.
export const Certifications = () => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div aria-hidden="true" className="p-2 bg-primary/10 rounded-lg text-primary">
          <BadgeCheck size={24} />
        </div>
        <h3 className="text-2xl font-semibold text-white">Certifications</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RESUME.certifications.map((cert) => {
          const content = (
            <>
              <div aria-hidden="true" className="mt-1 text-primary/60 group-hover:text-primary transition-colors">
                <BadgeCheck size={20} />
              </div>
              <div>
                <h4 className="font-medium text-white group-hover:text-primary transition-colors">{cert.name}</h4>
                <p className="text-sm text-text-secondary mt-1">{cert.issuer}</p>
              </div>
            </>
          );

          if (cert.url) {
            return (
              <a
                key={cert.name}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-start gap-4 p-5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer overflow-hidden"
              >
                {content}
                {/* Always-visible label instead of a hover overlay that hid the card's text. */}
                <span className="ml-auto self-center text-primary group-hover:underline text-sm font-medium flex items-center gap-1 whitespace-nowrap">
                  Verify <ExternalLink size={14} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            );
          }

          return (
            <div
              key={cert.name}
              className="group flex items-start gap-4 p-5 rounded-xl border border-white/5 bg-white/5"
            >
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
};
