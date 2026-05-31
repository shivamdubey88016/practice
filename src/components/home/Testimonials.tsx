import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card } from '../ui/Card';
import { TESTIMONIALS } from '../../data/seed';

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            What Our <span className="gradient-text">Members Say</span>
          </h2>
          <p className="mt-3 text-muted">Real stories from real transformations</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Card key={t.id} delay={i * 0.1}>
              <Quote className="mb-4 h-8 w-8 text-primary/40" />
              <p className="mb-4 text-muted">&ldquo;{t.content}&rdquo;</p>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-primary">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
