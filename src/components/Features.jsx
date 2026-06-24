import { motion } from 'framer-motion';
import {
  ListChecks,
  Code2,
  Brain,
  LineChart,
  NotebookPen,
  FlaskConical,
  FileSearch,
  ArrowUpRight,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const features = [
  {
    icon: ListChecks,
    title: 'MCQ Practice',
    desc: 'Thousands of curated multiple-choice questions across JavaScript, React, CSS, TypeScript and more — with instant explanations.',
    span: 'lg:col-span-2',
    accent: 'text-primary',
  },
  {
    icon: Code2,
    title: 'Coding Challenges',
    desc: 'Real interview-style problems in an in-browser editor with test cases and hints.',
    span: '',
    accent: 'text-blue-400',
  },
  {
    icon: Brain,
    title: 'AI Mock Interviews',
    desc: 'Realistic voice & text interviews powered by AI that adapt to your level and give scored feedback.',
    span: '',
    accent: 'text-purple-400',
  },
  {
    icon: LineChart,
    title: 'Progress Tracking',
    desc: 'Visual dashboards, streaks, topic mastery and rankings that keep you motivated every day.',
    span: 'lg:col-span-2',
    accent: 'text-amber-400',
  },
  {
    icon: NotebookPen,
    title: 'Smart Notes',
    desc: 'Capture concepts, snippets and revision cards linked to every problem you solve.',
    span: '',
    accent: 'text-teal-400',
  },
  {
    icon: FlaskConical,
    title: 'Frontend Labs',
    desc: 'Hands-on sandboxes to build real components and recreate UIs under timed conditions.',
    span: '',
    accent: 'text-pink-400',
  },
  {
    icon: FileSearch,
    title: 'Resume Analysis',
    desc: 'AI scans your resume against frontend job descriptions and suggests targeted improvements.',
    span: '',
    accent: 'text-emerald-400',
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Everything you need"
          title="One platform, every interview skill"
          subtitle="From your first MCQ to your final AI mock interview, FrontendAce covers the entire preparation journey."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`group relative rounded-2xl border border-border bg-card p-6 hover:border-border-light hover:bg-card-hover transition-all duration-300 overflow-hidden ${f.span}`}
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-[#0D0D0D] ${f.accent}`}>
                  <f.icon size={20} />
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-muted-dark opacity-0 group-hover:opacity-100 group-hover:text-white transition-all"
                />
              </div>
              <h3 className="relative mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="relative mt-2 text-sm text-muted leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
