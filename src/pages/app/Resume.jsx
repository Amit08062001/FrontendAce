import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSearch, Sparkles, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { PageHeader } from '../../components/app/PageHeader';
import { Button } from '../../components/ui/Button';
import { Progress } from '../../components/ui/Progress';

const KEYWORDS = ['react', 'javascript', 'typescript', 'css', 'html', 'accessibility', 'performance', 'testing', 'redux', 'tailwind', 'api', 'responsive', 'git', 'webpack', 'vite'];

export function Resume() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const analyze = () => {
    if (text.trim().length < 40) return;
    setAnalyzing(true);
    setTimeout(() => {
      const lower = text.toLowerCase();
      const found = KEYWORDS.filter((k) => lower.includes(k));
      const missing = KEYWORDS.filter((k) => !lower.includes(k));
      const words = text.trim().split(/\s+/).length;
      const hasMetrics = /\d+%|\d+\+|\$\d+/.test(text);
      const hasActionVerbs = /(built|led|designed|implemented|optimized|shipped|improved|reduced)/i.test(text);

      let score = 30;
      score += Math.min(35, found.length * 3);
      score += hasMetrics ? 15 : 0;
      score += hasActionVerbs ? 12 : 0;
      score += words > 120 ? 8 : 0;
      score = Math.min(98, score);

      const tips = [];
      if (!hasMetrics) tips.push('Add quantifiable metrics (e.g. “reduced load time by 40%”).');
      if (!hasActionVerbs) tips.push('Start bullet points with strong action verbs like “built” or “shipped”.');
      if (missing.length) tips.push(`Consider mentioning relevant skills: ${missing.slice(0, 5).join(', ')}.`);
      if (words < 120) tips.push('Expand on your impact — your resume looks a little thin.');
      if (tips.length === 0) tips.push('Excellent! Your resume is well-optimized for frontend roles.');

      setResult({ score, found, missing: missing.slice(0, 8), tips });
      setAnalyzing(false);
    }, 1000);
  };

  return (
    <div>
      <PageHeader title="Resume Analysis" subtitle="Paste your resume to get an instant frontend-focused score and tips." />
      {!result ? (
        <div className="rounded-2xl border border-border bg-card p-6 max-w-2xl">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your resume text here (experience, skills, projects)..."
            rows={12}
            className="w-full resize-none rounded-xl border border-border bg-[#0D0D0D] p-4 text-sm text-white placeholder:text-muted-dark outline-none focus:border-primary/60 font-mono leading-relaxed"
          />
          <div className="mt-4 flex items-center justify-between">
            <span className="text-2xs text-muted-dark">{text.trim() ? text.trim().split(/\s+/).length : 0} words</span>
            <Button onClick={analyze} disabled={text.trim().length < 40 || analyzing}>
              {analyzing ? (
                <span className="flex items-center gap-2"><span className="h-4 w-4 rounded-full border-2 border-black/30 border-t-black animate-spin" /> Analyzing...</span>
              ) : (
                <><Sparkles size={16} /> Analyze resume</>
              )}
            </Button>
          </div>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-[260px_1fr] gap-5 items-start">
          <div className="rounded-2xl border border-border bg-card p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary mb-4">
              <FileSearch size={26} />
            </div>
            <p className="text-4xl font-extrabold text-gradient-primary">{result.score}</p>
            <p className="text-muted text-sm">Resume score</p>
            <Progress value={result.score} className="mt-4" />
            <Button variant="secondary" className="mt-5 w-full" onClick={() => setResult(null)}>
              <RotateCcw size={15} /> Analyze again
            </Button>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-muted mb-3">Matched skills ({result.found.length})</h3>
              <div className="flex flex-wrap gap-2">
                {result.found.map((k) => (
                  <span key={k} className="flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-2xs text-primary capitalize">
                    <CheckCircle2 size={11} /> {k}
                  </span>
                ))}
                {result.found.length === 0 && <span className="text-sm text-muted">No key skills detected.</span>}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-muted mb-3">Recommendations</h3>
              <ul className="space-y-2.5">
                {result.tips.map((t, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-muted">
                    <AlertCircle size={16} className="text-amber-400 shrink-0 mt-0.5" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
