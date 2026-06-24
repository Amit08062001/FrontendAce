import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const testimonials = [
  { name: 'Priya Sharma', role: 'Frontend Engineer @ Stripe', text: 'The AI mock interviews were eerily close to my real Stripe loop. I walked in calm and prepared — landed the offer.', initials: 'PS', color: 'bg-primary/15 text-primary' },
  { name: 'Marcus Lee', role: 'SWE II @ Vercel', text: 'Progress tracking kept me accountable for 60 days straight. The topic-mastery dashboard is genuinely addictive.', initials: 'ML', color: 'bg-blue-500/15 text-blue-400' },
  { name: 'Ana Costa', role: 'UI Engineer @ Linear', text: 'Frontend Labs are unmatched. Rebuilding real components under time pressure made every interview feel trivial.', initials: 'AC', color: 'bg-purple-500/15 text-purple-400' },
  { name: 'David Kim', role: 'React Developer @ Notion', text: 'The MCQ explanations are gold. I finally understood the event loop after years of hand-waving through it.', initials: 'DK', color: 'bg-amber-500/15 text-amber-400' },
  { name: 'Sofia Rossi', role: 'Frontend Lead @ Figma', text: 'Resume analysis rewrote my bullet points to match the JD perfectly. Interview callbacks doubled overnight.', initials: 'SR', color: 'bg-teal-500/15 text-teal-400' },
  { name: 'James Wright', role: 'Junior Dev → Senior', text: 'Went from no callbacks to three offers in eight weeks. FrontendAce was the single best investment in my career.', initials: 'JW', color: 'bg-pink-500/15 text-pink-400' },
];

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Loved by developers"
          title="Trusted by engineers at top companies"
          subtitle="Thousands have used FrontendAce to turn interview anxiety into confident offers."
        />
        <div className="mt-14 columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
              className="break-inside-avoid rounded-2xl border border-border bg-card p-6 hover:border-border-light transition-colors"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={15} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-[15px] text-foreground/90 leading-relaxed">“{t.text}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
