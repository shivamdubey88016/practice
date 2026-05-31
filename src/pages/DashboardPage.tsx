import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Flame, Dumbbell, Scale, User as UserIcon, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { formatDate, getToday, capitalize } from '../utils/helpers';
import type { DietGoal } from '../types';

export default function DashboardPage() {
  const { user, stats, updateProfile, updateStats } = useAuth();
  const [profile, setProfile] = useState<{
    age: string; height: string; weight: string; goal: DietGoal;
  }>({
    age: user?.profile.age?.toString() ?? '',
    height: user?.profile.height?.toString() ?? '',
    weight: user?.profile.weight?.toString() ?? '',
    goal: user?.profile.goal ?? 'maintenance',
  });
  const [newWeight, setNewWeight] = useState('');
  const [saved, setSaved] = useState(false);

  if (!user || !stats) return null;

  const chartData = stats.weightHistory.map((w) => ({
    date: formatDate(w.date),
    weight: w.weight,
  }));

  const completedWorkouts = stats.workoutProgress.filter((p) => p.completed).length;
  const todayDiet = stats.dietLogs.find((l) => l.date === getToday());

  const handleSaveProfile = async () => {
    await updateProfile({
      age: profile.age ? parseInt(profile.age) : undefined,
      height: profile.height ? parseFloat(profile.height) : undefined,
      weight: profile.weight ? parseFloat(profile.weight) : undefined,
      goal: profile.goal,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAddWeight = async () => {
    const w = parseFloat(newWeight);
    if (isNaN(w) || w <= 0) return;
    const today = getToday();
    const history = stats.weightHistory.filter((h) => h.date !== today);
    await updateStats({
      ...stats,
      weightHistory: [...history, { date: today, weight: w }],
    });
    await updateProfile({ weight: w });
    setNewWeight('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold">
          Welcome, <span className="gradient-text">{user.name}</span>
        </h1>
        <p className="mt-1 text-muted">
          {user.membership ? `${capitalize(user.membership)} Member` : 'Free Account'} · Track your fitness journey
        </p>
      </motion.div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Flame, label: 'Day Streak', value: stats.streak, color: 'text-accent' },
          { icon: Dumbbell, label: 'Workouts Done', value: completedWorkouts, color: 'text-primary' },
          { icon: Scale, label: 'Current Weight', value: user.profile.weight ? `${user.profile.weight} kg` : '—', color: 'text-blue-400' },
          { icon: UserIcon, label: 'Goal', value: user.profile.goal ? capitalize(user.profile.goal) : 'Not set', color: 'text-purple-400' },
        ].map((stat, i) => (
          <Card key={stat.label} delay={i * 0.05} hover={false}>
            <stat.icon className={`mb-2 h-6 w-6 ${stat.color}`} />
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-muted">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card hover={false}>
          <h2 className="mb-4 font-display text-xl font-bold">Weight Tracking</h2>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3a4f" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip
                  contentStyle={{ background: '#1a2332', border: '1px solid #2d3a4f', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="weight" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-muted">No weight data yet. Log your first entry below.</p>
          )}
          <div className="mt-4 flex gap-2">
            <Input
              type="number"
              placeholder="Weight (kg)"
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
            />
            <Button onClick={handleAddWeight}>Log</Button>
          </div>
        </Card>

        <Card hover={false}>
          <h2 className="mb-4 font-display text-xl font-bold">Today&apos;s Diet</h2>
          {todayDiet ? (
            <div className="space-y-4">
              <ProgressBar value={todayDiet.calories} max={2200} label="Calories" color="accent" />
              <ProgressBar value={todayDiet.protein} max={160} label="Protein (g)" color="primary" />
              <ProgressBar value={todayDiet.water} max={8} label="Water (glasses)" color="blue" />
            </div>
          ) : (
            <p className="text-muted">No diet logged today. Visit the Diet Plans page to start tracking.</p>
          )}
        </Card>
      </div>

      <Card hover={false} className="mt-6">
        <h2 className="mb-4 font-display text-xl font-bold">Profile Settings</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input label="Age" type="number" value={profile.age} onChange={(e) => setProfile({ ...profile, age: e.target.value })} />
          <Input label="Height (cm)" type="number" value={profile.height} onChange={(e) => setProfile({ ...profile, height: e.target.value })} />
          <Input label="Weight (kg)" type="number" value={profile.weight} onChange={(e) => setProfile({ ...profile, weight: e.target.value })} />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted">Goal</label>
            <select
              value={profile.goal}
              onChange={(e) => setProfile({ ...profile, goal: e.target.value as DietGoal })}
              className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-white focus:border-primary focus:outline-none"
            >
              <option value="weight-loss">Weight Loss</option>
              <option value="muscle-gain">Muscle Gain</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>
        <Button className="mt-4" onClick={handleSaveProfile}>
          <Save size={16} /> {saved ? 'Saved!' : 'Save Profile'}
        </Button>
      </Card>

      <Card hover={false} className="mt-6">
        <h2 className="mb-4 font-display text-xl font-bold">Workout History</h2>
        {stats.workoutProgress.filter((p) => p.completed).length > 0 ? (
          <div className="space-y-2">
            {stats.workoutProgress
              .filter((p) => p.completed)
              .slice(-10)
              .reverse()
              .map((p, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-surface px-4 py-3">
                  <span className="text-sm text-white">Exercise completed</span>
                  <span className="text-xs text-muted">{formatDate(p.date)}</span>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-muted">No workouts completed yet. Head to Workouts to get started!</p>
        )}
      </Card>
    </div>
  );
}
