import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
          alt="Gym hero"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/60" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-semibold text-primary">
            #1 Fitness Destination
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Transform Your Body,{' '}
            <span className="gradient-text">Transform Your Life</span>
          </h1>
          <p className="mt-6 text-lg text-muted sm:text-xl">
            Join FitLife Gym and unlock your full potential with expert trainers, personalized workout plans, and nutrition guidance.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/register">
              <Button size="lg">
                Join Now <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/plans">
              <Button variant="outline" size="lg">
                <Play size={18} /> View Plans
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
