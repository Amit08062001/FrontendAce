import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ChevronRight, RotateCcw, Trophy } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/app/PageHeader';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Progress } from '../../components/ui/Progress';
import { QUESTIONS, TOPICS } from '../../data/questions';
import { cn } from '../../lib/utils';

export function Practice() {
  const { updateProgress } = useAuth();
  const [topic, setTopic] = useState('All');
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const quiz = useMemo(
    () => (topic === 'All' ? QUESTIONS : QUESTIONS.filter((q) => q.topic === topic)),
    [topic]
  );

  const q = quiz[index];

  const start = () => {
    setStarted(true);
    setIndex(0);
    setSelected(null);
    setRevealed(false);
    setScore(0);
    setFinished(false);
  };

  const submit = () => {
    if (selected === null) return;
    const correct = selected === q.answer;
    setRevealed(true);
    if (correct) setScore((s) => s + 1);

    updateProgress((prev) => {
      const mcq = { ...prev.mcq, byTopic: { ...prev.mcq.byTopic } };
      mcq.answered += 1;
      if (correct) mcq.correct += 1;
      const t = mcq.byTopic[q.topic] || { answered: 0, correct: 0 };
      mcq.byTopic[q.topic] = {
        answered: t.answered + 1,
        correct: t.correct + (correct ? 1 : 0),
      };
      const solved = correct && !prev.solvedProblems.includes(q.id)
        ? [...prev.solvedProblems, q.id]
        : prev.solvedProblems;
      return { ...prev, mcq, solvedProblems: solved, xp: (prev.xp || 0) + (correct ? 10 : 2) };
    });
  };

  const next = () => {
    if (index + 1 >= quiz.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setRevealed(false);
    }
  };

  if (!started) {
    return (
      <div>
        <PageHeader title="MCQ Practice" subtitle="Sharpen your fundamentals with instant feedback and explanations." />
        <div className="rounded-2xl border border-border bg-card p-6 max-w-xl">
          <p className="text-sm text-muted mb-3">Choose a topic</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {['All', ...TOPICS].map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                  topic === t
                    ? 'border-primary/40 bg-primary/10 text-primary'
                    : 'border-border text-muted hover:text-white hover:border-border-light'
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted mb-5">
            {quiz.length} question{quiz.length !== 1 && 's'} in this set.
          </p>
          <Button onClick={start} disabled={quiz.length === 0}>
            Start practice <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / quiz.length) * 100);
    return (
      <div>
        <PageHeader title="Practice complete" subtitle="Great work — your progress has been saved." />
        <div className="rounded-2xl border border-border bg-card p-8 max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary mb-5">
            <Trophy size={30} />
          </div>
          <p className="text-4xl font-extrabold text-gradient-primary">{score}/{quiz.length}</p>
          <p className="text-muted mt-1">{pct}% accuracy on this set</p>
          <Progress value={pct} className="mt-5" />
          <div className="mt-6 flex gap-3 justify-center">
            <Button onClick={start}><RotateCcw size={16} /> Try again</Button>
            <Button variant="secondary" onClick={() => setStarted(false)}>Change topic</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="MCQ Practice" subtitle={`${topic} • Question ${index + 1} of ${quiz.length}`} />
      <Progress value={((index) / quiz.length) * 100} className="mb-6" />

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-border bg-card p-6 max-w-2xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <Badge tone="primary">{q.topic}</Badge>
            <Badge tone={q.difficulty === 'Hard' ? 'amber' : q.difficulty === 'Medium' ? 'blue' : 'neutral'}>
              {q.difficulty}
            </Badge>
          </div>
          <h2 className="text-lg font-semibold leading-relaxed">{q.question}</h2>

          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, i) => {
              const isCorrect = revealed && i === q.answer;
              const isWrong = revealed && i === selected && selected !== q.answer;
              return (
                <button
                  key={i}
                  disabled={revealed}
                  onClick={() => setSelected(i)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors',
                    !revealed && selected === i && 'border-primary/50 bg-primary/10',
                    !revealed && selected !== i && 'border-border hover:border-border-light',
                    isCorrect && 'border-primary/60 bg-primary/15 text-primary',
                    isWrong && 'border-red-500/50 bg-red-500/10 text-red-400'
                  )}
                >
                  <span className="font-mono">{opt}</span>
                  {isCorrect && <Check size={18} />}
                  {isWrong && <X size={18} />}
                </button>
              );
            })}
          </div>

          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 rounded-xl border border-border bg-[#0D0D0D] p-4 text-sm text-muted"
            >
              <span className="font-semibold text-white">Explanation: </span>{q.explanation}
            </motion.div>
          )}

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-muted">Score: <span className="text-white font-semibold">{score}</span></span>
            {!revealed ? (
              <Button onClick={submit} disabled={selected === null}>Submit answer</Button>
            ) : (
              <Button onClick={next}>
                {index + 1 >= quiz.length ? 'Finish' : 'Next question'} <ChevronRight size={16} />
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
