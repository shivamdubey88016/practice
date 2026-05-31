import { getItem, setItem, STORAGE_KEYS } from './storage';
import { EXERCISES } from '../data/seed';
import type { Difficulty, Exercise, WorkoutProgress } from '../types';

function delay(ms = 200): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getExercises(level?: Difficulty): Promise<Exercise[]> {
  await delay();
  const exercises = getItem<Exercise[]>(STORAGE_KEYS.exercises, EXERCISES);
  return level ? exercises.filter((e) => e.level === level) : exercises;
}

export async function saveExercises(exercises: Exercise[]): Promise<void> {
  await delay();
  setItem(STORAGE_KEYS.exercises, exercises);
}

export async function addExercise(exercise: Omit<Exercise, 'id'>): Promise<Exercise> {
  await delay();
  const exercises = getItem<Exercise[]>(STORAGE_KEYS.exercises, EXERCISES);
  const newExercise: Exercise = { ...exercise, id: `ex-${Date.now()}` };
  exercises.push(newExercise);
  setItem(STORAGE_KEYS.exercises, exercises);
  return newExercise;
}

export async function updateExercise(id: string, data: Partial<Exercise>): Promise<Exercise> {
  await delay();
  const exercises = getItem<Exercise[]>(STORAGE_KEYS.exercises, EXERCISES);
  const idx = exercises.findIndex((e) => e.id === id);
  if (idx === -1) throw new Error('Exercise not found');
  exercises[idx] = { ...exercises[idx], ...data };
  setItem(STORAGE_KEYS.exercises, exercises);
  return exercises[idx];
}

export async function deleteExercise(id: string): Promise<void> {
  await delay();
  const exercises = getItem<Exercise[]>(STORAGE_KEYS.exercises, EXERCISES).filter((e) => e.id !== id);
  setItem(STORAGE_KEYS.exercises, exercises);
}

export function toggleWorkoutProgress(
  progress: WorkoutProgress[],
  exerciseId: string,
  userId: string,
  completed: boolean
): WorkoutProgress[] {
  const today = new Date().toISOString().split('T')[0];
  const existing = progress.find((p) => p.exerciseId === exerciseId && p.date === today);
  if (existing) {
    return progress.map((p) =>
      p.exerciseId === exerciseId && p.date === today ? { ...p, completed } : p
    );
  }
  return [...progress, { exerciseId, completed, date: today, userId }];
}

export function calculateStreak(lastDate: string | null, currentStreak: number): number {
  if (!lastDate) return 1;
  const last = new Date(lastDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  last.setHours(0, 0, 0, 0);
  const diff = (today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);
  if (diff === 0) return currentStreak;
  if (diff === 1) return currentStreak + 1;
  return 1;
}
