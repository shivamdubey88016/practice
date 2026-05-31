import { useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '../ui/Badge';
import type { Exercise } from '../../types';
import { cn } from '../../utils/helpers';

interface ExerciseCardProps {
  exercise: Exercise;
  completed: boolean;
  onToggle: (completed: boolean) => void;
}

const difficultyVariant = {
  beginner: 'success' as const,
  intermediate: 'warning' as const,
  advanced: 'danger' as const,
};

export function ExerciseCard({ exercise, completed, onToggle }: ExerciseCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'overflow-hidden rounded-2xl border bg-surface-light transition-all duration-300',
        completed ? 'border-primary/50 bg-primary/5' : 'border-border card-hover'
      )}
    >
      <div className="relative h-44 overflow-hidden">
        {!imgError ? (
          <img
            src={exercise.image}
            alt={exercise.name}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-surface-lighter text-muted">
            {exercise.name}
          </div>
        )}
        <div className="absolute right-3 top-3">
          <Badge variant={difficultyVariant[exercise.difficulty]}>
            {exercise.difficulty}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-white">{exercise.name}</h3>
          <button
            onClick={() => onToggle(!completed)}
            className={cn(
              'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-all',
              completed
                ? 'border-primary bg-primary text-white'
                : 'border-border hover:border-primary'
            )}
            aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
          >
            {completed && <Check size={16} />}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-muted">Sets × Reps</span>
            <p className="font-medium text-white">{exercise.sets} × {exercise.reps}</p>
          </div>
          <div>
            <span className="text-muted">Muscle Group</span>
            <p className="font-medium text-primary">{exercise.muscleGroup}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
