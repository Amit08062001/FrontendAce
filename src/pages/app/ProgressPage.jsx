import { motion } from 'framer-motion';
import { Trophy, Target, Flame, Zap, Brain, Code2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/app/PageHeader';
import { Progress } from '../../components/ui/Progress';
import { TOPICS } from '../../data/questions';

export function ProgressPage() {
  const { progress } = useAuth();
  const p = progress || {};
  const mcq = p.mcq || { answered: 0, correct: 0, byTopic: {} };
  const accuracy = mcq.answered ? Math.round((mcq.correct / mcq.answered) * 100) : 0;
  const interviews = p.interviews || [];
  const avgInterview = interviews.length
    ? (interviews.reduce((a, b) => a + b.score, 0) / interviews.length).toFixed(1)
    : '0.0';

  const cards = [
    { icon: Zap, label: 'Total XP', value: p.xp || 0, tone: 'text-primary' },
    { icon: Flame, label: 'Day streak', value: p.streak || 1, tone: 'text-amber-400' },
    { icon: Target, label: 'MCQ accuracy', value: `${accuracy}%`, tone: 'text-blue-400' },
    { icon: Code2, label: 'Challenges', value: p.challenges?.completed?.length || 0, tone: 'text-purple-400' },
    { icon: Brain, label: 'Interviews', value: interviews.length, tone: 'text-pink-400' },
    { icon: Trophy, label: 'Avg interview', value: `${avgInterview}/10`, tone: 'text-emerald-400' },
  ];

  return (
    <div>
      <PageHeader title="Your Progress" subtitle="Everything you’ve accomplished, tracked and saved." />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {cards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="rounded-2xl border border-border bg-card p-5">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ${c.tone} mb-3`}>
              <c.icon size={17} />
            </div>
            <p className={`text-2xl font-bold ${c.tone}`}>{c.value}</p>
            <p className="text-2xs text-muted-dark mt-0.5">{c.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-sm font-semibold text-muted mb-5">Topic mastery breakdown</h2>
        <div className="space-y-4">
          {TOPICS.map((topic) => {
            const t = mcq.byTopic?.[topic] || { answered: 0, correct: 0 };
            const pct = t.answered ? Math.round((t.correct / t.answered) * 100) : 0;
            return (
              <div key={topic}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-muted">{topic}</span>
                  <span className="text-white font-medium">{t.correct}/{t.answered} · {pct}%</span>
                </div>
                <Progress value={pct} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
