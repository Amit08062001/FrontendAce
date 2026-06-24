import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { useAuth } from '../context/AuthContext';

export function CTA() {
  const { user, openSignUp, showToast } = useAuth();
  const navigate = useNavigate();
  const start = () => (user ? navigate('/app') : openSignUp(() => navigate('/app')));
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 sm:px-16 sm:py-20 text-center"
        >
          <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000,transparent)]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-[600px] rounded-full bg-primary/20 blur-[120px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl sm:text-5xl font-extrabold tracking-tight text-gradient leading-tight">
              Your next offer starts here
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
              Join 50,000+ developers mastering frontend interviews with AI. Start free — no credit card required.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button size="lg" className="w-full sm:w-auto" onClick={start}>
                {user ? 'Go to dashboard' : 'Start practicing free'} <ArrowRight size={18} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => showToast('Thanks for your interest! Our team will reach out about a demo.')}
              >
                Book a demo
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
