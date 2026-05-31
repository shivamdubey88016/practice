export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type DietGoal = 'weight-loss' | 'muscle-gain' | 'maintenance';
export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
export type MealType = 'breakfast' | 'lunch' | 'snacks' | 'dinner';
export type MembershipTier = 'basic' | 'standard' | 'premium';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  membership: MembershipTier | null;
  profile: UserProfile;
  createdAt: string;
}

export interface UserProfile {
  age?: number;
  height?: number;
  weight?: number;
  goal?: DietGoal;
  avatar?: string;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  muscleGroup: string;
  difficulty: Difficulty;
  image: string;
  day: DayOfWeek;
  level: Difficulty;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  type: MealType;
  goal: DietGoal;
}

export interface DietPlan {
  id: string;
  goal: DietGoal;
  title: string;
  description: string;
  dailyCalories: number;
  dailyProtein: number;
  meals: Meal[];
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface MembershipPlan {
  id: string;
  tier: MembershipTier;
  name: string;
  price: number;
  period: string;
  features: string[];
  popular?: boolean;
}

export interface WorkoutProgress {
  exerciseId: string;
  completed: boolean;
  date: string;
  userId: string;
}

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface DietLog {
  date: string;
  calories: number;
  protein: number;
  water: number;
}

export interface UserStats {
  streak: number;
  lastWorkoutDate: string | null;
  weightHistory: WeightEntry[];
  dietLogs: DietLog[];
  workoutProgress: WorkoutProgress[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface GymStats {
  members: number;
  trainers: number;
  successStories: number;
}
