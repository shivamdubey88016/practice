import { getItem, setItem, STORAGE_KEYS } from './storage';
import { DEFAULT_ADMIN, DIET_PLANS, EXERCISES } from '../data/seed';
import type { User, UserStats } from '../types';

function delay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function initializeStorage(): Promise<void> {
  const initialized = getItem(STORAGE_KEYS.initialized, false);
  if (initialized) return;

  setItem(STORAGE_KEYS.users, [DEFAULT_ADMIN]);
  setItem(STORAGE_KEYS.exercises, EXERCISES);
  setItem(STORAGE_KEYS.dietPlans, DIET_PLANS);
  setItem(STORAGE_KEYS.contactMessages, []);
  setItem(STORAGE_KEYS.initialized, true);
}

export async function login(email: string, password: string): Promise<User> {
  await delay();
  const users = getItem<User[]>(STORAGE_KEYS.users, []);
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error('Invalid email or password');
  setItem(STORAGE_KEYS.currentUser, user);
  return user;
}

export async function register(data: {
  name: string;
  email: string;
  password: string;
}): Promise<User> {
  await delay();
  const users = getItem<User[]>(STORAGE_KEYS.users, []);
  if (users.some((u) => u.email === data.email)) {
    throw new Error('Email already registered');
  }
  const user: User = {
    id: `user-${Date.now()}`,
    name: data.name,
    email: data.email,
    password: data.password,
    role: 'user',
    membership: null,
    profile: {},
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  setItem(STORAGE_KEYS.users, users);
  setItem(STORAGE_KEYS.currentUser, user);
  initUserStats(user.id);
  return user;
}

export async function logout(): Promise<void> {
  await delay(100);
  removeCurrentUser();
}

function removeCurrentUser(): void {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
}

export function getCurrentUser(): User | null {
  return getItem<User | null>(STORAGE_KEYS.currentUser, null);
}

export async function updateProfile(userId: string, profile: Partial<User['profile']>): Promise<User> {
  await delay();
  const users = getItem<User[]>(STORAGE_KEYS.users, []);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error('User not found');
  users[idx] = { ...users[idx], profile: { ...users[idx].profile, ...profile } };
  setItem(STORAGE_KEYS.users, users);
  const current = getCurrentUser();
  if (current?.id === userId) setItem(STORAGE_KEYS.currentUser, users[idx]);
  return users[idx];
}

export async function updateMembership(userId: string, membership: User['membership']): Promise<User> {
  await delay();
  const users = getItem<User[]>(STORAGE_KEYS.users, []);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error('User not found');
  users[idx] = { ...users[idx], membership };
  setItem(STORAGE_KEYS.users, users);
  const current = getCurrentUser();
  if (current?.id === userId) setItem(STORAGE_KEYS.currentUser, users[idx]);
  return users[idx];
}

function statsKey(userId: string): string {
  return `${STORAGE_KEYS.userStats}_${userId}`;
}

function initUserStats(userId: string): void {
  const stats: UserStats = {
    streak: 0,
    lastWorkoutDate: null,
    weightHistory: [],
    dietLogs: [],
    workoutProgress: [],
  };
  setItem(statsKey(userId), stats);
}

export function getUserStats(userId: string): UserStats {
  const stats = getItem<UserStats | null>(statsKey(userId), null);
  if (!stats) {
    initUserStats(userId);
    return getItem<UserStats>(statsKey(userId), {
      streak: 0,
      lastWorkoutDate: null,
      weightHistory: [],
      dietLogs: [],
      workoutProgress: [],
    });
  }
  return stats;
}

export async function saveUserStats(userId: string, stats: UserStats): Promise<void> {
  await delay(100);
  setItem(statsKey(userId), stats);
}

export async function getAllUsers(): Promise<User[]> {
  await delay();
  return getItem<User[]>(STORAGE_KEYS.users, []);
}

export async function deleteUser(userId: string): Promise<void> {
  await delay();
  const users = getItem<User[]>(STORAGE_KEYS.users, []).filter((u) => u.id !== userId);
  setItem(STORAGE_KEYS.users, users);
}
