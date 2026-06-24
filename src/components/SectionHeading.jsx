import { motion } from 'framer-motion';
import { Badge } from './ui/Badge';

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-2xl text-center"
    >
      <Badge tone="primary" className="mb-4">{eyebrow}</Badge>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gradient leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
