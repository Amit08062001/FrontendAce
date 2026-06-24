import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

const plans = [
  {
    name: 'Free',
    monthly: 0,
    yearly: 0,
    desc: 'Everything to get started with frontend interview prep.',
    features: ['100+ MCQs per month', '20 coding challenges', 'Basic progress tracking', 'Community access', 'Smart notes'],
    cta: 'Start for free',
    featured: false,
  },
  {
    name: 'Pro',
    monthly: 19,
    yearly: 15,
    desc: 'For serious candidates targeting top companies.',
    features: ['Unlimited MCQs & challenges', 'Unlimited AI mock interviews', 'Full progress analytics', 'Frontend Labs access', 'Resume analysis', 'Guided roadmaps', 'Priority support'],
    cta: 'Start Pro trial',
    featured: true,
  },
  {
    name: 'Teams',
    monthly: 49,
    yearly: 39,
    desc: 'For bootcamps & teams preparing together.',
    features: ['Everything in Pro', 'Up to 10 seats', 'Team progress dashboard', 'Shared challenge sets', 'Admin controls', 'Dedicated success manager'],
    cta: 'Contact sales',
    featured: false,
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const { user, openSignUp, showToast } = useAuth();
  const navigate = useNavigate();

  const handlePlan = (plan) => {
    if (plan.name === 'Teams') {
      showToast('Thanks! Our sales team will be in touch about Teams plans.');
    } else if (user) {
      navigate('/app');
    } else {
      openSignUp(() => navigate('/app'));
    }
  };

  return (
    <section id="pricing" className="relative py-24 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          subtitle="Start free and upgrade when you\u2019re ready. Cancel anytime."
        />

        <div className="mt-8 flex items-center justify-center gap-3">
          <span className={cn('text-sm', !yearly ? 'text-white' : 'text-muted')}>Monthly</span>
          <button
            onClick={() => setYearly(!yearly)}
            className="relative h-6 w-11 rounded-full border border-border bg-card transition-colors"
          >
            <span
              className={cn(
                'absolute top-0.5 h-4 w-4 rounded-full bg-primary transition-all',
                yearly ? 'left-[22px]' : 'left-0.5'
              )}
            />
          </button>
          <span className={cn('text-sm', yearly ? 'text-white' : 'text-muted')}>
            Yearly
          </span>
          <Badge tone="primary">Save 20%</Badge>
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-5 items-start">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                'relative rounded-2xl border p-7',
                p.featured
                  ? 'border-primary/40 bg-card glow-primary lg:-mt-4 lg:mb-4'
                  : 'border-border bg-card'
              )}
            >
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge tone="primary" className="shadow-lg">
                    <Sparkles size={12} /> Most popular
                  </Badge>
                </div>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1.5 text-sm text-muted min-h-[40px]">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight">
                  ${yearly ? p.yearly : p.monthly}
                </span>
                <span className="text-muted text-sm">/mo</span>
              </div>
              <Button
                variant={p.featured ? 'primary' : 'secondary'}
                className="mt-6 w-full"
                onClick={() => handlePlan(p)}
              >
                {p.cta}
              </Button>
              <ul className="mt-7 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={17} className="text-primary shrink-0 mt-0.5" />
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
