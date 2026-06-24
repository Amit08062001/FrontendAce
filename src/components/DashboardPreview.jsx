import { Trophy, Code2, Brain, FileText, TrendingUp, Flame } from 'lucide-react';
import { Progress } from './ui/Progress';

export function DashboardPreview() {
  return (
    <div className="relative rounded-2xl border border-border bg-card/80 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-[#0D0D0D]">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        </div>
        <div className="ml-3 flex items-center gap-2 rounded-md bg-white/5 px-3 py-1 text-2xs text-muted-dark font-mono">
          app.frontendace.dev/dashboard
        </div>
      </div>

      <div className="grid grid-cols-12 min-h-[400px]">
        <div className="hidden sm:flex col-span-3 lg:col-span-2 flex-col gap-1 border-r border-border p-3 bg-[#0D0D0D]">
          {[
            { icon: TrendingUp, label: 'Dashboard', active: true },
            { icon: Code2, label: 'Challenges' },
            { icon: Brain, label: 'AI Interview' },
            { icon: FileText, label: 'Notes' },
            { icon: Trophy, label: 'Progress' },
          ].map((it) => (
            <div
              key={it.label}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs ${
                it.active ? 'bg-primary/10 text-primary' : 'text-muted'
              }`}
            >
              <it.icon size={15} />
              <span className="hidden lg:inline">{it.label}</span>
            </div>
          ))}
        </div>

        <div className="col-span-12 sm:col-span-9 lg:col-span-10 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-muted">Welcome back,</p>
              <p className="text-base font-semibold">Your progress overview</p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-400">
              <Flame size={13} /> 24 day streak
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {[
              { label: 'Problems Solved', value: '187', tone: 'text-primary' },
              { label: 'MCQ Accuracy', value: '92%', tone: 'text-blue-400' },
              { label: 'Mock Score', value: '8.4', tone: 'text-purple-400' },
              { label: 'Rank', value: '#412', tone: 'text-amber-400' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-[#0D0D0D] p-3">
                <p className="text-2xs text-muted-dark mb-1">{s.label}</p>
                <p className={`text-xl font-bold ${s.tone}`}>{s.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="lg:col-span-2 rounded-xl border border-border bg-[#0D0D0D] p-4">
              <p className="text-xs font-medium mb-3 text-muted">Topic Mastery</p>
              <div className="space-y-3">
                {[
                  { t: 'JavaScript', v: 88 },
                  { t: 'React', v: 74 },
                  { t: 'CSS & Layout', v: 61 },
                  { t: 'System Design', v: 42 },
                ].map((r) => (
                  <div key={r.t}>
                    <div className="flex justify-between text-2xs mb-1.5">
                      <span className="text-muted">{r.t}</span>
                      <span className="text-white font-medium">{r.v}%</span>
                    </div>
                    <Progress value={r.v} />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-[#0D0D0D] p-4 flex flex-col">
              <p className="text-xs font-medium mb-3 text-muted">Weekly Activity</p>
              <div className="flex items-end justify-between gap-1.5 flex-1 min-h-[120px]">
                {[40, 65, 35, 80, 55, 90, 70].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div
                      className="w-full rounded-md bg-gradient-to-t from-primary/40 to-primary"
                      style={{ height: `${h}%` }}
                    />
                    <span className="text-2xs text-muted-dark">{'SMTWTFS'[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
