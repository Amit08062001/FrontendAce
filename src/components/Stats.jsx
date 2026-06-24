import { motion } from 'framer-motion';

const stats = [
  { value: '50K+', label: 'Developers practicing' },
  { value: '500+', label: 'Coding challenges' },
  { value: '2M+', label: 'MCQs answered' },
  { value: '94%', label: 'Land their dream job' },
];

export function Stats() {
  return (
    <section className="relative border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gradient-primary">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
