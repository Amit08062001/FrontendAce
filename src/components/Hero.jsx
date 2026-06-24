import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Play, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { DashboardPreview } from './DashboardPreview';
import { useAuth } from '../context/AuthContext';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  const { user, openSignUp } = useAuth();
  const navigate = useNavigate();

  const startPracticing = () => {
    if (user) navigate('/app');
    else openSignUp(() => navigate('/app'));
  };

  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_30%,transparent_75%)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-primary/15 blur-[140px] animate-glow" />
      <div className="absolute top-40 left-10 h-72 w-72 rounded-full bg-teal-500/10 blur-[100px]" />
      <div className="absolute top-60 right-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-center text-center">
          <motion.a
            href="#features"
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3.5 py-1.5 text-sm text-muted hover:border-primary/40 transition-colors"
          >
            <span className="flex items-center gap-1.5 text-primary">
              <Sparkles size={14} />
              <span className="font-medium">New</span>
            </span>
            <span className="h-3.5 w-px bg-border" />
            AI Mock Interviews are now live
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </motion.a>

          <motion.h1
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-7 max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]"
          >
            <span className="text-gradient">Master Frontend</span>
            <br />
            <span className="text-gradient-primary">Interviews with AI</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-2xl text-lg text-muted leading-relaxed"
          >
            Practice MCQs, solve coding challenges, take AI mock interviews, receive
            personalized feedback, and track your progress — all in one premium platform
            built for frontend developers.
          </motion.p>

          <motion.div
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-col sm:flex-row items-center gap-3"
          >
            <Button size="lg" className="w-full sm:w-auto" onClick={startPracticing}>
              {user ? 'Go to dashboard' : 'Start practicing free'}
              <ArrowRight size={18} />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => scrollToId('interview')}
            >
              <Play size={16} className="fill-current" />
              Watch demo
            </Button>
          </motion.div>

          <motion.div
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-dark"
          >
            {['No credit card required', 'Free forever plan', '500+ challenges'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <Check size={15} className="text-primary" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          custom={5}
          variants={fade}
          initial="hidden"
          animate="show"
          className="relative mt-16 sm:mt-20"
        >
          <div className="absolute -inset-4 bg-gradient-to-b from-primary/15 to-transparent blur-2xl rounded-[2rem]" />
          <DashboardPreview />
        </motion.div>
      </div>
    </section>
  );
}
