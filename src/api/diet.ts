import { getItem, setItem, STORAGE_KEYS } from './storage';
import { DIET_PLANS } from '../data/seed';
import type { ContactMessage, DietGoal, DietPlan } from '../types';

function delay(ms = 200): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getDietPlans(goal?: DietGoal): Promise<DietPlan[]> {
  await delay();
  const plans = getItem<DietPlan[]>(STORAGE_KEYS.dietPlans, DIET_PLANS);
  return goal ? plans.filter((p) => p.goal === goal) : plans;
}

export async function saveDietPlans(plans: DietPlan[]): Promise<void> {
  await delay();
  setItem(STORAGE_KEYS.dietPlans, plans);
}

export async function updateDietPlan(id: string, data: Partial<DietPlan>): Promise<DietPlan> {
  await delay();
  const plans = getItem<DietPlan[]>(STORAGE_KEYS.dietPlans, DIET_PLANS);
  const idx = plans.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error('Diet plan not found');
  plans[idx] = { ...plans[idx], ...data };
  setItem(STORAGE_KEYS.dietPlans, plans);
  return plans[idx];
}

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

export async function submitContactForm(data: Omit<ContactMessage, 'id' | 'createdAt'>): Promise<ContactMessage> {
  await delay(400);
  const messages = getItem<ContactMessage[]>(STORAGE_KEYS.contactMessages, []);
  const message: ContactMessage = {
    ...data,
    id: `msg-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  messages.push(message);
  setItem(STORAGE_KEYS.contactMessages, messages);
  return message;
}

export async function getMemberStats(): Promise<{ totalUsers: number; activeMembers: number; premiumMembers: number }> {
  await delay();
  const users = getItem<{ membership: string | null; role: string }[]>(STORAGE_KEYS.users, []);
  const regularUsers = users.filter((u) => u.role === 'user');
  return {
    totalUsers: regularUsers.length,
    activeMembers: regularUsers.filter((u) => u.membership).length,
    premiumMembers: regularUsers.filter((u) => u.membership === 'premium').length,
  };
}
