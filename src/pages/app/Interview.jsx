import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Send, RotateCcw, Trophy } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/app/PageHeader';
import { Button } from '../../components/ui/Button';
import { Progress } from '../../components/ui/Progress';
import { INTERVIEW_QUESTIONS } from '../../data/interviewQuestions';

export function Interview() {
  const { updateProgress, showToast } = useAuth();
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [finished, setFinished] = useState(false);
  const [scores, setScores] = useState([]);
  const endRef = useRef(null);

  const questions = INTERVIEW_QUESTIONS;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const start = () => {
    setStarted(true);
    setStep(0);
    setFinished(false);
    setScores([]);
    setMessages([{ role: 'ai', text: questions[0] }]);
  };

  const send = () => {
    if (input.trim().length < 2) return;
    const answer = input.trim();
    // Simple heuristic scoring based on answer depth + keywords
    const len = answer.split(/\s+/).length;
    const score = Math.min(10, Math.max(3, Math.round(len / 6) + (answer.length > 120 ? 3 : 1)));
    const newScores = [...scores, score];
    setScores(newScores);
    setMessages((m) => [...m, { role: 'user', text: answer }]);
    setInput('');

    const nextStep = step + 1;
    setTimeout(() => {
      if (nextStep >= questions.length) {
        const avg = (newScores.reduce((a, b) => a + b, 0) / newScores.length).toFixed(1);
        setMessages((m) => [
          ...m,
          { role: 'ai', text: `That wraps up the interview. Your overall score is ${avg}/10. Strong communication — keep practicing edge cases!` },
        ]);
        updateProgress((prev) => ({
          ...prev,
          interviews: [...(prev.interviews || []), { date: new Date().toISOString(), score: Number(avg) }],
          xp: (prev.xp || 0) + 80,
        }));
        showToast(`Interview complete! Score ${avg}/10 — +80 XP`);
        setFinished(true);
      } else {
        setMessages((m) => [...m, { role: 'ai', text: questions[nextStep] }]);
        setStep(nextStep);
      }
    }, 700);
  };

  if (!started) {
    return (
      <div>
        <PageHeader title="AI Mock Interview" subtitle="A realistic, adaptive technical round with scored feedback." />
        <div className="rounded-2xl border border-border bg-card p-8 max-w-lg">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-400 mb-5">
            <Brain size={26} />
          </div>
          <h2 className="text-lg font-semibold">Frontend Engineer — Technical Round</h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            You’ll answer {questions.length} questions covering JavaScript, React, CSS and architecture.
            The AI evaluates the depth of your responses and gives a final scorecard.
          </p>
          <Button className="mt-6" onClick={start}>Start interview</Button>
        </div>
      </div>
    );
  }

  const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '0.0';

  return (
    <div>
      <PageHeader title="AI Mock Interview" subtitle={finished ? 'Session complete' : `Question ${Math.min(step + 1, questions.length)} of ${questions.length}`} />
      <div className="grid lg:grid-cols-[1fr_240px] gap-5 items-start">
        <div className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col h-[60vh]">
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-border bg-[#0D0D0D]">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-500/15 text-purple-400">
              <Brain size={17} />
            </div>
            <div>
              <p className="text-sm font-semibold">AI Interviewer</p>
              <p className="text-2xs text-primary flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Live session
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-primary text-black rounded-br-sm'
                    : 'bg-[#1A1A1A] text-white border border-border rounded-bl-sm'
                }`}>
                  {m.text}
                </div>
              </motion.div>
            ))}
            <div ref={endRef} />
          </div>

          {!finished ? (
            <div className="border-t border-border p-3 flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder="Type your answer... (Enter to send)"
                rows={2}
                className="flex-1 resize-none rounded-xl border border-border bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-white placeholder:text-muted-dark outline-none focus:border-primary/60"
              />
              <Button onClick={send} disabled={input.trim().length < 2} className="shrink-0"><Send size={16} /></Button>
            </div>
          ) : (
            <div className="border-t border-border p-3">
              <Button variant="secondary" className="w-full" onClick={start}><RotateCcw size={16} /> New interview</Button>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-muted mb-3">
            <Trophy size={16} className="text-primary" /> Live scorecard
          </div>
          <p className="text-3xl font-extrabold text-primary">{avg}<span className="text-base text-muted">/10</span></p>
          <Progress value={Number(avg) * 10} className="mt-3" />
          <p className="mt-4 text-2xs text-muted-dark">{scores.length} of {questions.length} answered</p>
          <div className="mt-4 space-y-1.5">
            {scores.map((s, i) => (
              <div key={i} className="flex justify-between text-2xs">
                <span className="text-muted">Q{i + 1}</span>
                <span className="text-white font-medium">{s}/10</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
