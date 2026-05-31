import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { getExercises, toggleWorkoutProgress, calculateStreak } from '../api/workouts';
import { ExerciseCard } from '../components/workout/ExerciseCard';
import { WeeklySchedule } from '../components/workout/WeeklySchedule';
import { useAuth } from '../context/AuthContext';
import { cn, getToday } from '../utils/helpers';
import type { Difficulty, DayOfWeek, Exercise } from '../types';

const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const LEVELS: Difficulty[] = ['beginner', 'intermediate', 'advanced'];

export default function WorkoutsPage() {
  const [level, setLevel] = useState<Difficulty>('beginner');
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Monday');
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const { user, stats, updateStats } = useAuth();

  useEffect(() => {
    getExercises(level).then(setExercises);
  }, [level]);

  const dayExercise = exercises.find((e) => e.day === selectedDay);

  const completedDays = useMemo(() => {
    if (!stats) return new Set<DayOfWeek>();
    const completed = new Set<DayOfWeek>();
    exercises.forEach((ex) => {
      const prog = stats.workoutProgress.find(
        (p) => p.exerciseId === ex.id && p.completed
      );
      if (prog) completed.add(ex.day);
    });
    return completed;
  }, [stats, exercises]);

  const isCompleted = stats?.workoutProgress.some(
    (p) => p.exerciseId === dayExercise?.id && p.date === getToday() && p.completed
  ) ?? false;

  const handleToggle = async (completed: boolean) => {
    if (!user || !stats || !dayExercise) return;
    const newProgress = toggleWorkoutProgress(
      stats.workoutProgress,
      dayExercise.id,
      user.id,
      completed
    );
    const today = getToday();
    const newStreak = completed
      ? calculateStreak(stats.lastWorkoutDate, stats.streak)
      : stats.streak;
    await updateStats({
      ...stats,
      workoutProgress: newProgress,
      lastWorkoutDate: completed ? today : stats.lastWorkoutDate,
      streak: newStreak,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Daily <span className="gradient-text">Workout Routine</span>
        </h1>
        <p className="mt-2 text-muted">Structured weekly programs tailored to your fitness level</p>
      </motion.div>

      <div className="mt-8 flex flex-wrap gap-2">
        {LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={cn(
              'rounded-xl px-5 py-2.5 text-sm font-semibold capitalize transition-all',
              level === l
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'bg-surface-light text-muted hover:text-white'
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <WeeklySchedule
          days={DAYS}
          selectedDay={selectedDay}
          onSelect={setSelectedDay}
          completedDays={completedDays}
        />
      </div>

      <div className="mt-8">
        {dayExercise ? (
          <div className="max-w-md">
            <ExerciseCard
              exercise={dayExercise}
              completed={isCompleted}
              onToggle={handleToggle}
            />
            {!user && (
              <p className="mt-4 text-sm text-muted">
                <a href="/login" className="text-primary hover:underline">Login</a> to track your progress
              </p>
            )}
          </div>
        ) : (
          <p className="text-muted">No exercise scheduled for this day.</p>
        )}
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {exercises.map((ex) => {
          const done = stats?.workoutProgress.some(
            (p) => p.exerciseId === ex.id && p.completed
          );
          return (
            <div key={ex.id} className="rounded-xl border border-border bg-surface-light p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-primary">{ex.day}</p>
                  <p className="font-semibold text-white">{ex.name}</p>
                </div>
                {done && (
                  <span className="rounded-full bg-primary/20 px-2 py-1 text-xs text-primary">Done</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
