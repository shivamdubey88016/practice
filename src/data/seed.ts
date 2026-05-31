import type {
  DietPlan,
  Exercise,
  GymStats,
  MembershipPlan,
  Testimonial,
  Trainer,
  User,
} from '../types';

export const GYM_STATS: GymStats = {
  members: 2500,
  trainers: 45,
  successStories: 1200,
};

export const TRAINERS: Trainer[] = [
  {
    id: 't1',
    name: 'Marcus Chen',
    specialty: 'Strength & Conditioning',
    experience: '12 years',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop',
    bio: 'Former competitive powerlifter specializing in strength programs and injury prevention.',
  },
  {
    id: 't2',
    name: 'Sarah Mitchell',
    specialty: 'HIIT & Fat Loss',
    experience: '8 years',
    image: 'https://images.unsplash.com/photo-1594381898410-846e2d193aaa?w=400&h=400&fit=crop',
    bio: 'Certified nutrition coach helping clients achieve sustainable weight loss through HIIT.',
  },
  {
    id: 't3',
    name: 'James Rodriguez',
    specialty: 'Bodybuilding',
    experience: '10 years',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop',
    bio: 'IFBB pro coach focused on hypertrophy training and competition prep.',
  },
  {
    id: 't4',
    name: 'Emily Watson',
    specialty: 'Yoga & Mobility',
    experience: '6 years',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop',
    bio: 'RYT-500 yoga instructor blending flexibility work with functional fitness.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'tm1',
    name: 'David Park',
    role: 'Lost 35 lbs in 4 months',
    content: 'FitLife transformed my approach to fitness. The trainers are incredible and the community keeps me motivated every day.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: 'tm2',
    name: 'Lisa Thompson',
    role: 'Marathon finisher',
    content: 'From couch to marathon in 8 months. The structured workout plans and diet guidance made all the difference.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    id: 'tm3',
    name: 'Michael Brooks',
    role: 'Gained 20 lbs muscle',
    content: 'The premium plan and personal training sessions helped me break through every plateau. Best investment in myself.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'mp1',
    tier: 'basic',
    name: 'Basic',
    price: 29,
    period: 'month',
    features: [
      'Gym access (6AM - 10PM)',
      'Locker room access',
      'Basic workout plans',
      'Fitness assessment',
      'Mobile app access',
    ],
  },
  {
    id: 'mp2',
    tier: 'standard',
    name: 'Standard',
    price: 59,
    period: 'month',
    popular: true,
    features: [
      '24/7 gym access',
      'All group classes',
      'Personalized diet plans',
      'Progress tracking dashboard',
      'Sauna & steam room',
      'Guest passes (2/month)',
    ],
  },
  {
    id: 'mp3',
    tier: 'premium',
    name: 'Premium',
    price: 99,
    period: 'month',
    features: [
      'Everything in Standard',
      '4 personal training sessions/month',
      'Nutrition coaching',
      'Priority class booking',
      'Recovery lounge access',
      'Complimentary supplements',
      'Unlimited guest passes',
    ],
  },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

const EXERCISE_TEMPLATES: Record<string, Omit<Exercise, 'id' | 'day' | 'level'>[]> = {
  beginner: [
    { name: 'Bodyweight Squats', sets: 3, reps: '12-15', muscleGroup: 'Legs', difficulty: 'beginner', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=250&fit=crop' },
    { name: 'Push-ups (Knee)', sets: 3, reps: '8-10', muscleGroup: 'Chest', difficulty: 'beginner', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=250&fit=crop' },
    { name: 'Dumbbell Rows', sets: 3, reps: '10-12', muscleGroup: 'Back', difficulty: 'beginner', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop' },
    { name: 'Plank Hold', sets: 3, reps: '30 sec', muscleGroup: 'Core', difficulty: 'beginner', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=250&fit=crop' },
    { name: 'Walking Lunges', sets: 3, reps: '10 each leg', muscleGroup: 'Legs', difficulty: 'beginner', image: 'https://images.unsplash.com/photo-1434682881778-081b4f9e2d2d?w=400&h=250&fit=crop' },
    { name: 'Lat Pulldown', sets: 3, reps: '10-12', muscleGroup: 'Back', difficulty: 'beginner', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop' },
    { name: 'Rest & Stretch', sets: 1, reps: '20 min', muscleGroup: 'Recovery', difficulty: 'beginner', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop' },
  ],
  intermediate: [
    { name: 'Barbell Squats', sets: 4, reps: '8-10', muscleGroup: 'Legs', difficulty: 'intermediate', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=250&fit=crop' },
    { name: 'Bench Press', sets: 4, reps: '8-10', muscleGroup: 'Chest', difficulty: 'intermediate', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop' },
    { name: 'Deadlifts', sets: 4, reps: '6-8', muscleGroup: 'Back', difficulty: 'intermediate', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=250&fit=crop' },
    { name: 'Pull-ups', sets: 3, reps: '6-10', muscleGroup: 'Back', difficulty: 'intermediate', image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=250&fit=crop' },
    { name: 'Overhead Press', sets: 3, reps: '8-10', muscleGroup: 'Shoulders', difficulty: 'intermediate', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=250&fit=crop' },
    { name: 'Romanian Deadlifts', sets: 3, reps: '10-12', muscleGroup: 'Hamstrings', difficulty: 'intermediate', image: 'https://images.unsplash.com/photo-1434682881778-081b4f9e2d2d?w=400&h=250&fit=crop' },
    { name: 'Active Recovery', sets: 1, reps: '30 min', muscleGroup: 'Recovery', difficulty: 'intermediate', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop' },
  ],
  advanced: [
    { name: 'Front Squats', sets: 5, reps: '5', muscleGroup: 'Legs', difficulty: 'advanced', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=250&fit=crop' },
    { name: 'Weighted Dips', sets: 4, reps: '8-12', muscleGroup: 'Chest', difficulty: 'advanced', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop' },
    { name: 'Sumo Deadlifts', sets: 5, reps: '3-5', muscleGroup: 'Back', difficulty: 'advanced', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=250&fit=crop' },
    { name: 'Muscle-ups', sets: 4, reps: '5-8', muscleGroup: 'Full Body', difficulty: 'advanced', image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=250&fit=crop' },
    { name: 'Clean & Press', sets: 4, reps: '6-8', muscleGroup: 'Full Body', difficulty: 'advanced', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=250&fit=crop' },
    { name: 'Pistol Squats', sets: 3, reps: '8 each leg', muscleGroup: 'Legs', difficulty: 'advanced', image: 'https://images.unsplash.com/photo-1434682881778-081b4f9e2d2d?w=400&h=250&fit=crop' },
    { name: 'Mobility & Foam Roll', sets: 1, reps: '45 min', muscleGroup: 'Recovery', difficulty: 'advanced', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop' },
  ],
};

function generateExercises(): Exercise[] {
  const exercises: Exercise[] = [];
  (['beginner', 'intermediate', 'advanced'] as const).forEach((level) => {
    EXERCISE_TEMPLATES[level].forEach((template, i) => {
      exercises.push({
        ...template,
        id: `${level}-${i}`,
        day: DAYS[i],
        level,
      });
    });
  });
  return exercises;
}

export const EXERCISES = generateExercises();

export const DIET_PLANS: DietPlan[] = [
  {
    id: 'dp1',
    goal: 'weight-loss',
    title: 'Weight Loss Plan',
    description: 'Calorie deficit plan designed for sustainable fat loss while preserving muscle.',
    dailyCalories: 1800,
    dailyProtein: 140,
    meals: [
      { id: 'm1', name: 'Greek Yogurt & Berries', calories: 280, protein: 22, type: 'breakfast', goal: 'weight-loss' },
      { id: 'm2', name: 'Grilled Chicken Salad', calories: 420, protein: 38, type: 'lunch', goal: 'weight-loss' },
      { id: 'm3', name: 'Protein Shake & Almonds', calories: 220, protein: 25, type: 'snacks', goal: 'weight-loss' },
      { id: 'm4', name: 'Baked Salmon & Veggies', calories: 480, protein: 42, type: 'dinner', goal: 'weight-loss' },
    ],
  },
  {
    id: 'dp2',
    goal: 'muscle-gain',
    title: 'Muscle Gain Plan',
    description: 'High protein, calorie surplus plan optimized for lean muscle growth.',
    dailyCalories: 2800,
    dailyProtein: 200,
    meals: [
      { id: 'm5', name: 'Oatmeal & Eggs', calories: 520, protein: 32, type: 'breakfast', goal: 'muscle-gain' },
      { id: 'm6', name: 'Steak & Rice Bowl', calories: 680, protein: 48, type: 'lunch', goal: 'muscle-gain' },
      { id: 'm7', name: 'PB Banana Toast', calories: 380, protein: 18, type: 'snacks', goal: 'muscle-gain' },
      { id: 'm8', name: 'Chicken Pasta', calories: 720, protein: 52, type: 'dinner', goal: 'muscle-gain' },
    ],
  },
  {
    id: 'dp3',
    goal: 'maintenance',
    title: 'Maintenance Plan',
    description: 'Balanced nutrition plan to maintain current weight and support active lifestyle.',
    dailyCalories: 2200,
    dailyProtein: 160,
    meals: [
      { id: 'm9', name: 'Avocado Toast & Smoothie', calories: 420, protein: 18, type: 'breakfast', goal: 'maintenance' },
      { id: 'm10', name: 'Turkey Wrap', calories: 480, protein: 35, type: 'lunch', goal: 'maintenance' },
      { id: 'm11', name: 'Hummus & Veggies', calories: 200, protein: 8, type: 'snacks', goal: 'maintenance' },
      { id: 'm12', name: 'Grilled Fish Tacos', calories: 520, protein: 38, type: 'dinner', goal: 'maintenance' },
    ],
  },
];

export const DEFAULT_ADMIN: User = {
  id: 'admin-1',
  name: 'Admin',
  email: 'admin@fitlife.com',
  password: 'admin123',
  role: 'admin',
  membership: 'premium',
  profile: {},
  createdAt: new Date().toISOString(),
};

export const GYM_INFO = {
  address: 'Ghazaibad uttar pradesh',
  phone: '+91 7070880116',
  email: 'sd3587160@gmail.com',
  hours: {
    weekdays: '5:00 AM - 11:00 PM',
    weekends: '6:00 AM - 9:00 PM',
  },
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.966789012!2d-73.988234!3d40.748817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU1LjciTiA3M8KwNTknMTcuNiJX!5e0!3m2!1sen!2sus!4v1234567890',
  social: {
    facebook: 'https://facebook.com/fitlifegym',
    instagram: 'https://instagram.com/fitlifegym',
    twitter: 'https://twitter.com/fitlifegym',
    youtube: 'https://youtube.com/fitlifegym',
  },
};
