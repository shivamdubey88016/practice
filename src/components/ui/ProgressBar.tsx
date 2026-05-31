import { cn } from '../../utils/helpers';

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  color?: 'primary' | 'accent' | 'blue';
  showPercent?: boolean;
}

const colors = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  blue: 'bg-blue-500',
};

export function ProgressBar({ value, max, label, color = 'primary', showPercent = true }: ProgressBarProps) {
  const percent = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="mb-2 flex justify-between text-sm">
          {label && <span className="text-muted">{label}</span>}
          {showPercent && <span className="font-medium text-white">{percent}%</span>}
        </div>
      )}
      <div className="h-2.5 overflow-hidden rounded-full bg-surface">
        <div
          className={cn('h-full rounded-full transition-all duration-500', colors[color])}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-muted">
        {value} / {max}
      </p>
    </div>
  );
}
