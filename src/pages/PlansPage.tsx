import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MEMBERSHIP_PLANS } from '../data/seed';
import { PricingCard } from '../components/plans/PricingCard';
import { useAuth } from '../context/AuthContext';

export default function PlansPage() {
  const { user, updateMembership } = useAuth();
  const navigate = useNavigate();

  const handleSelect = async (tier: 'basic' | 'standard' | 'premium') => {
    if (!user) {
      navigate('/register');
      return;
    }
    await updateMembership(tier);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Membership <span className="gradient-text">Plans</span>
        </h1>
        <p className="mt-3 text-muted">Choose the plan that fits your fitness goals and lifestyle</p>
      </motion.div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {MEMBERSHIP_PLANS.map((plan) => (
          <PricingCard
            key={plan.id}
            plan={plan}
            onSelect={handleSelect}
            currentTier={user?.membership}
          />
        ))}
      </div>
    </div>
  );
}
