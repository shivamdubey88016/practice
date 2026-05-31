import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { cn } from '../../utils/helpers';
import type { MembershipPlan } from '../../types';

interface PricingCardProps {
  plan: MembershipPlan;
  onSelect: (tier: MembershipPlan['tier']) => void;
  currentTier?: string | null;
}

export function PricingCard({ plan, onSelect, currentTier }: PricingCardProps) {
  const isCurrent = currentTier === plan.tier;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        'relative rounded-2xl border p-8 transition-all duration-300',
        plan.popular
          ? 'border-primary bg-gradient-to-b from-primary/10 to-surface-light shadow-xl shadow-primary/10'
          : 'border-border bg-surface-light card-hover'
      )}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase text-white">
          Most Popular
        </span>
      )}

      <h3 className="font-display text-2xl font-bold text-white">{plan.name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-display text-5xl font-extrabold text-white">${plan.price}</span>
        <span className="text-muted">/{plan.period}</span>
      </div>

      <ul className="mt-8 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-muted">
            <Check size={18} className="mt-0.5 shrink-0 text-primary" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        className="mt-8 w-full"
        variant={plan.popular ? 'primary' : 'outline'}
        onClick={() => onSelect(plan.tier)}
        disabled={isCurrent}
      >
        {isCurrent ? 'Current Plan' : 'Choose Plan'}
      </Button>
    </motion.div>
  );
}
