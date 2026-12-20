
import React from 'react';
import { Hero } from './components/Hero';
import { ExperienceLog } from './components/ExperienceLog';
import { BentoGrid } from './components/BentoGrid';
import { Projects } from './components/Projects';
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex justify-end sm:justify-between items-center">
          {/* The hero already shows the name in large type, so phones drop it here to fit the links. */}
          <div className="hidden sm:block font-semibold text-lg tracking-tight">Vikas Kumar</div>
          <div className="flex gap-2 sm:gap-4 items-center">
            <a href="#projects" className="inline-block px-2 py-2 text-sm font-medium text-text-secondary hover:text-white transition-colors">
                Projects
            </a>
            <a href="#ai-workflow" className="inline-block px-2 py-2 text-sm font-medium text-text-secondary hover:text-white transition-colors">
                AI Workflow
            </a>
            <a href="#experience" className="hidden sm:inline-block px-2 py-2 text-sm font-medium text-text-secondary hover:text-white transition-colors">
                Experience
            </a>
            <a
                href="mailto:vkvikaskumar447@gmail.com"
                className="inline-block px-2 py-2 text-sm font-medium text-text-secondary hover:text-white transition-colors"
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
                Hands-on test automation, CI/CD and AI tooling, with results I can point to.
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
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Projects.</h2>
              <p className="text-xl text-text-secondary max-w-2xl mb-8">
                Things I've built, with the code to back them up.
              </p>
              <Projects />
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
              <h2 className="text-3xl md:text-5xl font-bold mb-4">AI in My QA Workflow.</h2>
              <p className="text-xl text-text-secondary max-w-2xl">
                Where agents help, and where a person still signs off.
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
                8+ years of QA across automotive, financial services and manufacturing.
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
