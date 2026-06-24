import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ListChecks, Code2, Brain, FileSearch, ArrowUpRight, Target, CheckCircle2, Award } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/app/PageHeader';
import { Progress } from '../../components/ui/Progress';
import { QUESTIONS, TOPICS } from '../../data/questions';
import { CHALLENGES } from '../../data/challenges';

export function Dashboard() {
  const { user, progress } = useAuth();
  const p = progress || {};
  const mcq = p.mcq || { answered: 0, correct: 0, byTopic: {} };
  const accuracy = mcq.answered ? Math.round((mcq.correct / mcq.answered) * 100) : 0;
  const challengesDone = p.challenges?.completed?.length || 0;
  const interviews = p.interviews?.length || 0;

  const stats = [
    { label: 'MCQs answered', value: mcq.answered, tone: 'text-primary', icon: ListChecks },
    { label: 'Accuracy', value: `${accuracy}%`, tone: 'text-blue-400', icon: Target },
    { label: 'Challenges done', value: challengesDone, tone: 'text-purple-400', icon: Code2 },
    { label: 'Interviews taken', value: interviews, tone: 'text-amber-400', icon: Brain },
  ];

  const quick = [
    { to: '/app/practice', label: 'Practice MCQs', desc: `${QUESTIONS.length} questions ready`, icon: ListChecks, color: 'text-primary' },
    { to: '/app/challenges', label: 'Solve a challenge', desc: `${CHALLENGES.length} coding problems`, icon: Code2, color: 'text-blue-400' },
    { to: '/app/interview', label: 'AI mock interview', desc: 'Adaptive technical round', icon: Brain, color: 'text-purple-400' },
    { to: '/app/resume', label: 'Analyze resume', desc: 'Get instant feedback', icon: FileSearch, color: 'text-emerald-400' },
  ];

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'developer'}`}
        subtitle="Here’s your interview-prep snapshot. Keep the streak alive!"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-[#0D0D0D] ${s.tone} mb-3`}>
              <s.icon size={17} />
            </div>
            <p className={`text-2xl font-bold ${s.tone}`}>{s.value}</p>
            <p className="text-2xs text-muted-dark mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-muted mb-4">Quick actions</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {quick.map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-[#0D0D0D] p-4 hover:border-border-light transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ${q.color}`}>
                    <q.icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{q.label}</p>
                    <p className="text-2xs text-muted-dark">{q.desc}</p>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-muted-dark group-hover:text-white transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold text-muted mb-4">Topic mastery</h2>
          <div className="space-y-3">
            {TOPICS.map((topic) => {
              const t = mcq.byTopic?.[topic] || { answered: 0, correct: 0 };
              const pct = t.answered ? Math.round((t.correct / t.answered) * 100) : 0;
              return (
                <div key={topic}>
                  <div className="flex justify-between text-2xs mb-1.5">
                    <span className="text-muted">{topic}</span>
                    <span className="text-white font-medium">{pct}%</span>
                  </div>
                  <Progress value={pct} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 grid sm:grid-cols-3 gap-3">
        {[
          { icon: CheckCircle2, label: 'Total XP', value: p.xp || 0, tone: 'text-primary' },
          { icon: Award, label: 'Current streak', value: `${p.streak || 1} days`, tone: 'text-amber-400' },
          { icon: Target, label: 'Correct answers', value: mcq.correct, tone: 'text-blue-400' },
        ].map((b) => (
          <div key={b.label} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ${b.tone}`}>
              <b.icon size={18} />
            </div>
            <div>
              <p className="text-lg font-bold">{b.value}</p>
              <p className="text-2xs text-muted-dark">{b.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
