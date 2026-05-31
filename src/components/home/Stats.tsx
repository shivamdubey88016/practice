import { motion } from 'framer-motion';
import { Users, Award, Trophy } from 'lucide-react';
import { GYM_STATS } from '../../data/seed';

const stats = [
  { icon: Users, value: GYM_STATS.members, label: 'Active Members', suffix: '+' },
  { icon: Award, value: GYM_STATS.trainers, label: 'Expert Trainers', suffix: '+' },
  { icon: Trophy, value: GYM_STATS.successStories, label: 'Success Stories', suffix: '+' },
];

export function Stats() {
  return (
    <section className="border-y border-border bg-surface-light py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20">
                <stat.icon className="h-7 w-7 text-primary" />
              </div>
              <p className="font-display text-4xl font-bold text-white">
                {stat.value.toLocaleString()}{stat.suffix}
              </p>
              <p className="mt-1 text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
