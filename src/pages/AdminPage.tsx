import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Trash2, Plus, Edit2, BarChart3 } from 'lucide-react';
import { getAllUsers, deleteUser } from '../api/auth';
import { getExercises, addExercise, updateExercise, deleteExercise } from '../api/workouts';
import { getDietPlans, updateDietPlan } from '../api/diet';
import { getMemberStats } from '../api/diet';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import type { User, Exercise, DietPlan, Difficulty, DayOfWeek } from '../types';
import { capitalize } from '../utils/helpers';

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [dietPlans, setDietPlans] = useState<DietPlan[]>([]);
  const [stats, setStats] = useState({ totalUsers: 0, activeMembers: 0, premiumMembers: 0 });
  const [tab, setTab] = useState<'users' | 'workouts' | 'diets' | 'stats'>('stats');
  const [editExercise, setEditExercise] = useState<Exercise | null>(null);
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [exerciseForm, setExerciseForm] = useState<{
    name: string; sets: string; reps: string; muscleGroup: string;
    difficulty: Difficulty; image: string; day: DayOfWeek; level: Difficulty;
  }>({
    name: '', sets: '3', reps: '10', muscleGroup: '', difficulty: 'beginner',
    image: '', day: 'Monday', level: 'beginner',
  });

  const loadData = async () => {
    const [u, e, d, s] = await Promise.all([
      getAllUsers(), getExercises(), getDietPlans(), getMemberStats(),
    ]);
    setUsers(u.filter((user) => user.role === 'user'));
    setExercises(e);
    setDietPlans(d);
    setStats(s);
  };

  useEffect(() => { loadData(); }, []);

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Delete this user?')) return;
    await deleteUser(id);
    loadData();
  };

  const handleSaveExercise = async () => {
    const data = {
      ...exerciseForm,
      sets: parseInt(exerciseForm.sets),
      difficulty: exerciseForm.difficulty,
      level: exerciseForm.level,
    };
    if (editExercise) {
      await updateExercise(editExercise.id, data);
    } else {
      await addExercise(data);
    }
    setEditExercise(null);
    setShowAddExercise(false);
    setExerciseForm({ name: '', sets: '3', reps: '10', muscleGroup: '', difficulty: 'beginner', image: '', day: 'Monday', level: 'beginner' });
    loadData();
  };

  const handleDeleteExercise = async (id: string) => {
    if (!confirm('Delete this exercise?')) return;
    await deleteExercise(id);
    loadData();
  };

  const handleUpdateDietCalories = async (plan: DietPlan, calories: number) => {
    await updateDietPlan(plan.id, { dailyCalories: calories });
    loadData();
  };

  const tabs = [
    { id: 'stats' as const, label: 'Statistics', icon: BarChart3 },
    { id: 'users' as const, label: 'Users', icon: Users },
    { id: 'workouts' as const, label: 'Workouts', icon: Edit2 },
    { id: 'diets' as const, label: 'Diet Plans', icon: Edit2 },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold">
          Admin <span className="gradient-text">Panel</span>
        </h1>
        <p className="mt-1 text-muted">Manage users, workouts, and diet plans</p>
      </motion.div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
              tab === t.id ? 'bg-primary text-white' : 'bg-surface-light text-muted hover:text-white'
            }`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'stats' && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Users', value: stats.totalUsers },
            { label: 'Active Members', value: stats.activeMembers },
            { label: 'Premium Members', value: stats.premiumMembers },
          ].map((s, i) => (
            <Card key={s.label} delay={i * 0.1} hover={false}>
              <p className="text-3xl font-bold text-primary">{s.value}</p>
              <p className="text-muted">{s.label}</p>
            </Card>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <Card hover={false} className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-muted">
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Email</th>
                <th className="pb-3 pr-4">Membership</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-border/50">
                  <td className="py-3 pr-4 text-white">{u.name}</td>
                  <td className="py-3 pr-4 text-muted">{u.email}</td>
                  <td className="py-3 pr-4">
                    {u.membership ? (
                      <Badge variant="success">{capitalize(u.membership)}</Badge>
                    ) : (
                      <Badge>None</Badge>
                    )}
                  </td>
                  <td className="py-3">
                    <button onClick={() => handleDeleteUser(u.id)} className="text-red-400 hover:text-red-300">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'workouts' && (
        <div className="mt-8">
          <Button onClick={() => { setShowAddExercise(true); setEditExercise(null); }} className="mb-4">
            <Plus size={16} /> Add Exercise
          </Button>
          <div className="grid gap-3">
            {exercises.slice(0, 15).map((ex) => (
              <div key={ex.id} className="flex items-center justify-between rounded-xl border border-border bg-surface-light p-4">
                <div>
                  <p className="font-semibold text-white">{ex.name}</p>
                  <p className="text-xs text-muted">{ex.level} · {ex.day} · {ex.muscleGroup}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditExercise(ex); setExerciseForm({ name: ex.name, sets: String(ex.sets), reps: ex.reps, muscleGroup: ex.muscleGroup, difficulty: ex.difficulty, image: ex.image, day: ex.day, level: ex.level }); setShowAddExercise(true); }} className="text-primary">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDeleteExercise(ex.id)} className="text-red-400">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'diets' && (
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {dietPlans.map((plan) => (
            <Card key={plan.id} hover={false}>
              <h3 className="font-bold text-white">{plan.title}</h3>
              <p className="mt-1 text-sm text-muted">{plan.description}</p>
              <div className="mt-4">
                <Input
                  label="Daily Calories"
                  type="number"
                  defaultValue={plan.dailyCalories}
                  onBlur={(e) => handleUpdateDietCalories(plan, parseInt(e.target.value))}
                />
              </div>
              <p className="mt-2 text-sm text-muted">{plan.meals.length} meals configured</p>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={showAddExercise}
        onClose={() => { setShowAddExercise(false); setEditExercise(null); }}
        title={editExercise ? 'Edit Exercise' : 'Add Exercise'}
      >
        <div className="space-y-3">
          <Input label="Name" value={exerciseForm.name} onChange={(e) => setExerciseForm({ ...exerciseForm, name: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Sets" value={exerciseForm.sets} onChange={(e) => setExerciseForm({ ...exerciseForm, sets: e.target.value })} />
            <Input label="Reps" value={exerciseForm.reps} onChange={(e) => setExerciseForm({ ...exerciseForm, reps: e.target.value })} />
          </div>
          <Input label="Muscle Group" value={exerciseForm.muscleGroup} onChange={(e) => setExerciseForm({ ...exerciseForm, muscleGroup: e.target.value })} />
          <Input label="Image URL" value={exerciseForm.image} onChange={(e) => setExerciseForm({ ...exerciseForm, image: e.target.value })} />
          <Button className="w-full" onClick={handleSaveExercise}>
            {editExercise ? 'Update' : 'Add'} Exercise
          </Button>
        </div>
      </Modal>
    </div>
  );
}
