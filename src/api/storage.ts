const STORAGE_KEYS = {
  users: 'fitlife_users',
  exercises: 'fitlife_exercises',
  dietPlans: 'fitlife_diet_plans',
  currentUser: 'fitlife_current_user',
  userStats: 'fitlife_user_stats',
  contactMessages: 'fitlife_contact_messages',
  initialized: 'fitlife_initialized',
} as const;

export function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeItem(key: string): void {
  localStorage.removeItem(key);
}

export { STORAGE_KEYS };
