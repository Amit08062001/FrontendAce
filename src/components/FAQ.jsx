import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { cn } from '../lib/utils';

const faqs = [
  { q: 'Do I need any prior experience to start?', a: 'Not at all. FrontendAce adapts to your level — from complete beginners to senior engineers. The guided roadmap meets you wherever you are and scales up as you improve.' },
  { q: 'How do the AI mock interviews work?', a: 'Our AI conducts realistic technical interviews via voice or text, asks adaptive follow-up questions based on your answers, and produces a detailed scorecard covering accuracy, communication and problem-solving.' },
  { q: 'Which technologies are covered?', a: 'JavaScript, TypeScript, React, HTML, CSS, accessibility, performance, system design and frontend architecture — with new question sets and labs added every week.' },
  { q: 'Can I cancel my subscription anytime?', a: 'Yes. You can upgrade, downgrade or cancel at any moment from your dashboard. No lock-in, no hidden fees — your free plan stays free forever.' },
  { q: 'Does resume analysis really help?', a: 'Our AI compares your resume against real frontend job descriptions, scores it, and rewrites bullet points to highlight impact and match keywords recruiters and ATS systems look for.' },
  { q: 'Is there a free plan?', a: 'Absolutely. The Free plan includes MCQs, coding challenges, smart notes and basic progress tracking — enough to make real progress before you ever upgrade.' },
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="font-medium text-[15px]">{f.q}</span>
                <Plus
                  size={20}
                  className={cn(
                    'shrink-0 text-muted transition-transform duration-300',
                    open === i && 'rotate-45 text-primary'
                  )}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-5 pb-5 text-sm text-muted leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
