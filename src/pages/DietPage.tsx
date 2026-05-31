import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Calculator, Utensils } from 'lucide-react';
import { getDietPlans, calculateBMI, getBMICategory } from '../api/diet';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { cn, capitalize, getToday } from '../utils/helpers';
import type { DietGoal, DietPlan, MealType } from '../types';

const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'snacks', 'dinner'];
const GOALS: DietGoal[] = ['weight-loss', 'muscle-gain', 'maintenance'];
const WATER_GOAL = 8;

export default function DietPage() {
  const [goal, setGoal] = useState<DietGoal>('weight-loss');
  const [plan, setPlan] = useState<DietPlan | null>(null);
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [water, setWater] = useState(0);
  const { user, stats, updateStats } = useAuth();

  useEffect(() => {
    getDietPlans(goal).then((plans) => setPlan(plans[0] ?? null));
  }, [goal]);

  useEffect(() => {
    const todayLog = stats?.dietLogs.find((l) => l.date === getToday());
    if (todayLog) setWater(todayLog.water);
  }, [stats]);

  const handleBMICalc = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w > 0 && h > 0) setBmi(calculateBMI(w, h));
  };

  const updateWater = async (glasses: number) => {
    const newWater = Math.max(0, Math.min(WATER_GOAL, glasses));
    setWater(newWater);
    if (!user || !stats || !plan) return;
    const today = getToday();
    const existing = stats.dietLogs.find((l) => l.date === today);
    const newLog = {
      date: today,
      calories: existing?.calories ?? plan.dailyCalories * 0.5,
      protein: existing?.protein ?? plan.dailyProtein * 0.5,
      water: newWater,
    };
    const logs = stats.dietLogs.filter((l) => l.date !== today);
    await updateStats({ ...stats, dietLogs: [...logs, newLog] });
  };

  const todayLog = stats?.dietLogs.find((l) => l.date === getToday());
  const calories = todayLog?.calories ?? (plan ? plan.dailyCalories * 0.6 : 0);
  const protein = todayLog?.protein ?? (plan ? plan.dailyProtein * 0.5 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Diet & <span className="gradient-text">Nutrition Plans</span>
        </h1>
        <p className="mt-2 text-muted">Goal-based meal plans to fuel your fitness journey</p>
      </motion.div>

      <div className="mt-8 flex flex-wrap gap-2">
        {GOALS.map((g) => (
          <button
            key={g}
            onClick={() => setGoal(g)}
            className={cn(
              'rounded-xl px-5 py-2.5 text-sm font-semibold transition-all',
              goal === g ? 'bg-primary text-white' : 'bg-surface-light text-muted hover:text-white'
            )}
          >
            {capitalize(g)}
          </button>
        ))}
      </div>

      {plan && (
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card hover={false}>
              <div className="mb-6 flex items-center gap-3">
                <Utensils className="text-primary" />
                <div>
                  <h2 className="font-display text-xl font-bold">{plan.title}</h2>
                  <p className="text-sm text-muted">{plan.description}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {MEAL_TYPES.map((type, i) => {
                  const meal = plan.meals.find((m) => m.type === type);
                  return (
                    <motion.div
                      key={type}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="rounded-xl border border-border bg-surface p-4"
                    >
                      <p className="text-xs font-semibold uppercase text-primary">{type}</p>
                      <p className="mt-1 font-semibold text-white">{meal?.name ?? '—'}</p>
                      {meal && (
                        <p className="mt-1 text-sm text-muted">
                          {meal.calories} cal · {meal.protein}g protein
                        </p>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card hover={false}>
              <h3 className="mb-4 font-display font-bold">Daily Tracking</h3>
              <ProgressBar value={calories} max={plan.dailyCalories} label="Calories" color="accent" />
              <div className="mt-4">
                <ProgressBar value={protein} max={plan.dailyProtein} label="Protein (g)" color="primary" />
              </div>
            </Card>

            <Card hover={false}>
              <div className="mb-4 flex items-center gap-2">
                <Droplets className="text-blue-400" />
                <h3 className="font-display font-bold">Water Intake</h3>
              </div>
              <ProgressBar value={water} max={WATER_GOAL} label="Glasses" color="blue" />
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => updateWater(water - 1)}>-</Button>
                <Button size="sm" onClick={() => updateWater(water + 1)}>+ Add Glass</Button>
              </div>
            </Card>

            <Card hover={false}>
              <div className="mb-4 flex items-center gap-2">
                <Calculator className="text-primary" />
                <h3 className="font-display font-bold">BMI Calculator</h3>
              </div>
              <div className="space-y-3">
                <Input
                  label="Weight (kg)"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="70"
                />
                <Input
                  label="Height (cm)"
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="175"
                />
                <Button className="w-full" onClick={handleBMICalc}>Calculate BMI</Button>
                {bmi !== null && (
                  <div className="rounded-xl bg-surface p-4 text-center">
                    <p className="text-3xl font-bold text-primary">{bmi}</p>
                    <p className="text-sm text-muted">{getBMICategory(bmi)}</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
