import { motion } from 'framer-motion';
import { Brain, Mic, Sparkles, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/Badge';
import { Progress } from './ui/Progress';

const messages = [
  { role: 'ai', text: 'Let\u2019s start. Can you explain the difference between useMemo and useCallback in React?' },
  { role: 'user', text: 'Sure. useMemo memoizes a computed value, while useCallback memoizes a function reference — both prevent unnecessary re-computation between renders.' },
  { role: 'ai', text: 'Great. When would memoizing actually hurt performance?' },
];

export function AIInterview() {
  return (
    <section id="interview" className="relative py-24 sm:py-32 border-t border-border">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[700px] rounded-full bg-purple-500/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge tone="purple" className="mb-4">
              <Sparkles size={13} /> AI Mock Interview
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient leading-tight">
              Interview with an AI that feels real
            </h2>
            <p className="mt-4 text-lg text-muted leading-relaxed">
              Practice adaptive technical interviews any time. The AI asks follow-up
              questions, evaluates your answers, and delivers a detailed scorecard with
              actionable feedback.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Voice & text-based interviews tailored to your role',
                'Adaptive difficulty based on your responses',
                'Detailed scorecards on communication & accuracy',
                'Replay transcripts and review every answer',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-muted">{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-[#0D0D0D]">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-500/15 text-purple-400">
                    <Brain size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">AI Interviewer</p>
                    <p className="text-2xs text-primary flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Live session
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-muted-dark">12:47</span>
              </div>

              <div className="p-5 space-y-4 max-h-[340px] overflow-hidden">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.25 }}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-primary text-black rounded-br-sm'
                          : 'bg-[#1A1A1A] text-white border border-border rounded-bl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="px-5 py-4 border-t border-border bg-[#0D0D0D] flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-black">
                  <Mic size={18} />
                </div>
                <div className="flex-1 flex items-end gap-0.5 h-8">
                  {[30, 60, 45, 80, 55, 70, 40, 90, 50, 65, 35, 75, 45, 60, 30].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-full bg-primary/50"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden sm:block rounded-xl border border-border bg-card p-4 shadow-xl w-44">
              <p className="text-2xs text-muted-dark mb-2">Current score</p>
              <p className="text-2xl font-extrabold text-primary">8.4<span className="text-sm text-muted">/10</span></p>
              <Progress value={84} className="mt-2" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
