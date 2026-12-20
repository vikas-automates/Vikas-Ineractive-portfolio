import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Bot, Users, ShieldCheck, Search, Bug } from 'lucide-react';

interface Stage {
  title: string;
  description: string;
  icon: React.ReactNode;
}

// Described at the level of general practice. No employer-internal programme
// names, team make-up or internal process detail belongs here.
const STAGES: Stage[] = [
  {
    title: "Test Design",
    description: "AI drafts test scenarios from a story's acceptance criteria. I prune them, fill the gaps and decide what actually gets automated.",
    icon: <FileText size={20} />,
  },
  {
    title: "Code Generation",
    description: "Agents write the automation code: page objects, specs and test data, following the framework's existing patterns.",
    icon: <Bot size={20} />,
  },
  {
    title: "Human Review",
    description: "I review agent-written tests like any pull request: are the assertions real, are the locators stable, does the test cover what the requirement says?",
    icon: <Users size={20} />,
  },
  {
    title: "CI Gate",
    description: "Suites run automatically before merge, so nothing reaches the main branch on an agent's word alone.",
    icon: <ShieldCheck size={20} />,
  },
  {
    title: "AI-Assisted Exploratory Testing",
    description: "An agent drives the browser through an MCP tool against the acceptance criteria. I verify every failure by hand before it's reported.",
    icon: <Search size={20} />,
  },
  {
    title: "Failure Triage",
    description: "AI groups failures and suggests likely causes. Confirmed defects are drafted into bug tickets, and I check each one before it's filed.",
    icon: <Bug size={20} />,
  },
];

export const AIWorkflow = () => {
  return (
    <div className="w-full">
      <div className="glass-panel rounded-3xl p-6 md:p-10 mb-10">
        <p className="text-lg text-text-secondary leading-relaxed max-w-3xl">
          AI agents now take part in most of my testing work, from designing tests to triaging failures. The rule I hold to is that every step ends with a person checking the output. Here's how that works.
        </p>
      </div>

      <div className="relative border-l border-white/10 ml-4 md:ml-0 space-y-10">
        {STAGES.map((stage, idx) => (
          <motion.div
            key={stage.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="relative pl-8 md:pl-12"
          >
            <div aria-hidden="true" className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-black" />
            <div className="glass-panel rounded-2xl p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                {stage.icon}
              </div>
              <div>
                <div className="text-xs font-mono text-text-secondary mb-1">STEP {idx + 1}</div>
                <h4 className="text-lg font-semibold text-white mb-2">{stage.title}</h4>
                <p className="text-text-secondary leading-relaxed">{stage.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
