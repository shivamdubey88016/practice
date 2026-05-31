import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { TRAINERS } from '../../data/seed';

export function TrainerShowcase() {
  return (
    <section className="bg-surface-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Meet Our <span className="gradient-text">Expert Trainers</span>
          </h2>
          <p className="mt-3 text-muted">World-class coaches dedicated to your success</p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer, i) => (
            <Card key={trainer.id} delay={i * 0.1} className="overflow-hidden p-0">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-light to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-white">{trainer.name}</h3>
                <p className="text-sm text-primary">{trainer.specialty}</p>
                <p className="mt-2 text-xs text-muted">{trainer.experience} experience</p>
                <p className="mt-3 text-sm text-muted line-clamp-2">{trainer.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
