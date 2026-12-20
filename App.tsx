
import React from 'react';
import { Hero } from './components/Hero';
import { ExperienceLog } from './components/ExperienceLog';
import { BentoGrid } from './components/BentoGrid';
import { ProjectShowcase } from './components/ProjectShowcase';
import { AIWorkflow } from './components/AIWorkflow';
import { Certifications } from './components/Certifications';
import { Footer } from './components/Footer';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';

const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    // reducedMotion="user" honours the visitor's OS "reduce motion" setting.
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen w-full bg-background text-text selection:bg-primary selection:text-white overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to content
      </a>

      {/* Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation (Simple Sticky) */}
      <nav aria-label="Main" className="fixed top-0 w-full z-40 glass-panel border-b-0 border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-semibold text-lg tracking-tight">Vikas Kumar</div>
          <div className="flex gap-4 sm:gap-6 items-center">
            <a href="#projects" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">
                Projects
            </a>
            <a href="#ai-workflow" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">
                AI Workflow
            </a>
            <a href="#experience" className="hidden sm:inline text-sm font-medium text-text-secondary hover:text-white transition-colors">
                Experience
            </a>
            <a
                href="mailto:vkvikaskumar447@gmail.com"
                className="text-sm font-medium text-text-secondary hover:text-white transition-colors"
            >
                Contact
            </a>
          </div>
        </div>
      </nav>

      <main id="main" tabIndex={-1} className="relative z-10 w-full focus:outline-none">
        <Hero />
        
        <div className="max-w-6xl mx-auto px-6 py-24 space-y-32">
          
          <section id="highlights" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Expertise & Highlights.</h2>
              <p className="text-xl text-text-secondary max-w-2xl">
                Combining architectural vision with hands-on automation to accelerate delivery.
              </p>
            </motion.div>
            <BentoGrid />
          </section>

          <section id="projects" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Automation Showcase.</h2>
              <p className="text-xl text-text-secondary max-w-2xl mb-8">
                Explore a live representation of a robust Playwright automation framework, featuring Page Object Model architecture, CI/CD integration, and Reporting.
              </p>
              <ProjectShowcase />
            </motion.div>
          </section>

          <section id="ai-workflow" className="scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">AI-Native Delivery.</h2>
              <p className="text-xl text-text-secondary max-w-2xl">
                Piloting an agent-orchestrated SDLC — from story breakdown to AI-assisted exploratory testing.
              </p>
            </motion.div>
            <AIWorkflow />
          </section>

          <section id="certifications" className="scroll-mt-24">
             <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Certifications & Achievements.</h2>
              <p className="text-xl text-text-secondary max-w-2xl">
                Recognized credentials and impact-driven results throughout my career.
              </p>
            </motion.div>
            <Certifications />
          </section>

          <section id="experience" className="scroll-mt-24">
             <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional Journey.</h2>
              <p className="text-xl text-text-secondary max-w-2xl">
                A track record of leadership in QA Automation across Automotive, Financial, and Manufacturing sectors.
              </p>
            </motion.div>
            <ExperienceLog />
          </section>

        </div>
      </main>

      <Footer />
    </div>
    </MotionConfig>
  );
};

export default App;
