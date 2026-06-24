import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Clock, ArrowLeft, CheckCircle2, Play } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/app/PageHeader';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { CHALLENGES } from '../../data/challenges';

export function Challenges() {
  const { progress, updateProgress, showToast } = useAuth();
  const completed = progress?.challenges?.completed || [];
  const [active, setActive] = useState(null);
  const [code, setCode] = useState('');

  const open = (c) => {
    setActive(c);
    setCode(c.starter);
  };

  const markComplete = () => {
    if (!completed.includes(active.id)) {
      updateProgress((prev) => ({
        ...prev,
        challenges: { completed: [...(prev.challenges?.completed || []), active.id] },
        xp: (prev.xp || 0) + 50,
      }));
      showToast(`“${active.title}” marked complete! +50 XP`);
    } else {
      showToast('Already completed — nice work!');
    }
  };

  if (active) {
    return (
      <div>
        <button onClick={() => setActive(null)} className="flex items-center gap-1.5 text-sm text-muted hover:text-white mb-5 transition-colors">
          <ArrowLeft size={15} /> All challenges
        </button>
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <Badge tone="primary">{active.topic}</Badge>
              <Badge tone={active.difficulty === 'Hard' ? 'amber' : 'blue'}>{active.difficulty}</Badge>
              <span className="flex items-center gap-1 text-2xs text-muted-dark"><Clock size={12} /> {active.time}</span>
            </div>
            <h1 className="text-xl font-bold">{active.title}</h1>
            <p className="mt-3 text-sm text-muted leading-relaxed">{active.desc}</p>
            {completed.includes(active.id) && (
              <div className="mt-4 flex items-center gap-2 text-sm text-primary">
                <CheckCircle2 size={16} /> Completed
              </div>
            )}
          </div>
          <div className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-[#0D0D0D]">
              <Code2 size={15} className="text-primary" />
              <span className="text-xs font-mono text-muted">solution.js</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 min-h-[280px] resize-none bg-[#0D0D0D] p-4 font-mono text-sm text-white outline-none"
            />
            <div className="flex items-center justify-between gap-3 border-t border-border p-3">
              <span className="text-2xs text-muted-dark">Write your solution, then mark complete.</span>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => showToast('Tests passed (demo runner).')}>
                  <Play size={14} /> Run
                </Button>
                <Button size="sm" onClick={markComplete}>Mark complete</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Coding Challenges"
        subtitle={`${completed.length} of ${CHALLENGES.length} completed`}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        {CHALLENGES.map((c, i) => {
          const done = completed.includes(c.id);
          return (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => open(c)}
              className="group text-left rounded-2xl border border-border bg-card p-5 hover:border-border-light transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ${done ? 'text-primary' : 'text-muted'}`}>
                  {done ? <CheckCircle2 size={18} /> : <Code2 size={18} />}
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={c.difficulty === 'Hard' ? 'amber' : c.difficulty === 'Medium' ? 'blue' : 'neutral'}>
                    {c.difficulty}
                  </Badge>
                </div>
              </div>
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-1.5 text-sm text-muted line-clamp-2">{c.desc}</p>
              <div className="mt-3 flex items-center gap-3 text-2xs text-muted-dark">
                <span>{c.topic}</span><span className="flex items-center gap-1"><Clock size={11} /> {c.time}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
