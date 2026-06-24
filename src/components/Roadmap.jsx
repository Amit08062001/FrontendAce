import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Lock } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Progress } from './ui/Progress';
import { Badge } from './ui/Badge';

const steps = [
  { title: 'HTML & CSS Foundations', status: 'done', count: '32 / 32', desc: 'Semantic markup, flexbox, grid, responsive design.' },
  { title: 'JavaScript Deep Dive', status: 'done', count: '48 / 48', desc: 'Closures, async, event loop, prototypes & ES2024.' },
  { title: 'React & Component Patterns', status: 'active', count: '21 / 40', desc: 'Hooks, state, performance, suspense & server components.' },
  { title: 'TypeScript for Frontend', status: 'locked', count: '0 / 28', desc: 'Generics, utility types, narrowing & real-world typing.' },
  { title: 'System Design & Architecture', status: 'locked', count: '0 / 18', desc: 'Rendering strategies, scalability & frontend infra.' },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 sm:py-32 border-t border-border">
      <div className="absolute inset-0 dot-bg opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Guided Roadmap"
          title="A clear path from junior to senior"
          subtitle="Follow structured tracks that adapt to your strengths and unlock as you master each topic."
        />

        <div className="mt-14 grid lg:grid-cols-[1fr_360px] gap-6 items-start">
          <div className="relative">
            <div className="absolute left-[22px] top-4 bottom-4 w-px bg-border" />
            <div className="space-y-3">
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="relative flex gap-4 rounded-2xl border border-border bg-card p-4 hover:border-border-light transition-colors"
                >
                  <div className="relative z-10 shrink-0">
                    {s.status === 'done' && (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                        <CheckCircle2 size={20} />
                      </div>
                    )}
                    {s.status === 'active' && (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary bg-primary/15 text-primary animate-pulse">
                        <Circle size={20} />
                      </div>
                    )}
                    {s.status === 'locked' && (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-[#0D0D0D] text-muted-dark">
                        <Lock size={18} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h3 className={`font-semibold ${s.status === 'locked' ? 'text-muted' : 'text-white'}`}>
                        {s.title}
                      </h3>
                      {s.status === 'done' && <Badge tone="primary">Completed</Badge>}
                      {s.status === 'active' && <Badge tone="amber">In progress</Badge>}
                    </div>
                    <p className="mt-1 text-sm text-muted">{s.desc}</p>
                    <p className="mt-2 text-2xs font-mono text-muted-dark">{s.count} lessons</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-24 rounded-2xl border border-border bg-card p-6"
          >
            <p className="text-sm text-muted">Overall completion</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-gradient-primary">38%</span>
              <span className="text-sm text-muted">on track</span>
            </div>
            <Progress value={38} className="mt-4" />

            <div className="mt-6 space-y-3 border-t border-border pt-5">
              {[
                { l: 'Lessons completed', v: '101' },
                { l: 'Current streak', v: '24 days' },
                { l: 'Est. job-ready in', v: '6 weeks' },
              ].map((r) => (
                <div key={r.l} className="flex items-center justify-between text-sm">
                  <span className="text-muted">{r.l}</span>
                  <span className="font-semibold">{r.v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
