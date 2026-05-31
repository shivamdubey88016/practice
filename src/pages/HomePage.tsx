import { Hero } from '../components/home/Hero';
import { Stats } from '../components/home/Stats';
import { Testimonials } from '../components/home/Testimonials';
import { TrainerShowcase } from '../components/home/TrainerShowcase';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <TrainerShowcase />
      <Testimonials />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10 p-10 sm:p-16"
          >
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-4 text-lg text-muted">
              Join thousands of members who have transformed their lives at FitLife Gym.
            </p>
            <Link to="/register" className="mt-8 inline-block">
              <Button size="lg">
                Get Started Today <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
