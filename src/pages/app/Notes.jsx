import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, NotebookPen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/app/PageHeader';
import { Button } from '../../components/ui/Button';

export function Notes() {
  const { progress, updateProgress } = useAuth();
  const notes = progress?.notes || [];
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const note = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title: title.trim(),
      body: body.trim(),
      date: new Date().toISOString(),
    };
    updateProgress((prev) => ({ ...prev, notes: [note, ...(prev.notes || [])] }));
    setTitle('');
    setBody('');
  };

  const remove = (id) => {
    updateProgress((prev) => ({ ...prev, notes: (prev.notes || []).filter((n) => n.id !== id) }));
  };

  return (
    <div>
      <PageHeader title="Smart Notes" subtitle="Capture concepts and snippets as you learn. Saved automatically." />
      <div className="grid lg:grid-cols-[360px_1fr] gap-5 items-start">
        <form onSubmit={add} className="rounded-2xl border border-border bg-card p-5">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            className="h-11 w-full rounded-xl border border-border bg-[#0D0D0D] px-3.5 text-sm text-white placeholder:text-muted-dark outline-none focus:border-primary/60 mb-3"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your note, code snippet or revision card..."
            rows={6}
            className="w-full resize-none rounded-xl border border-border bg-[#0D0D0D] p-3.5 text-sm text-white placeholder:text-muted-dark outline-none focus:border-primary/60"
          />
          <Button type="submit" className="mt-3 w-full" disabled={!title.trim()}>
            <Plus size={16} /> Add note
          </Button>
        </form>

        <div>
          {notes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center">
              <NotebookPen size={28} className="mx-auto text-muted-dark mb-3" />
              <p className="text-muted">No notes yet. Create your first one to start your revision deck.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              <AnimatePresence>
                {notes.map((n) => (
                  <motion.div
                    key={n.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="group rounded-2xl border border-border bg-card p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold">{n.title}</h3>
                      <button onClick={() => remove(n.id)} className="text-muted-dark opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all">
                        <Trash2 size={15} />
                      </button>
                    </div>
                    {n.body && <p className="mt-2 text-sm text-muted whitespace-pre-wrap leading-relaxed">{n.body}</p>}
                    <p className="mt-3 text-2xs text-muted-dark">{new Date(n.date).toLocaleDateString()}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
