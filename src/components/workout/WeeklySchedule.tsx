import { cn } from '../../utils/helpers';
import type { DayOfWeek } from '../../types';

interface WeeklyScheduleProps {
  days: DayOfWeek[];
  selectedDay: DayOfWeek;
  onSelect: (day: DayOfWeek) => void;
  completedDays: Set<DayOfWeek>;
}

export function WeeklySchedule({ days, selectedDay, onSelect, completedDays }: WeeklyScheduleProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {days.map((day) => {
        const isSelected = day === selectedDay;
        const isCompleted = completedDays.has(day);
        return (
          <button
            key={day}
            onClick={() => onSelect(day)}
            className={cn(
              'flex min-w-[100px] flex-col items-center rounded-xl border px-4 py-3 transition-all',
              isSelected
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border bg-surface-light text-muted hover:border-primary/50 hover:text-white'
            )}
          >
            <span className="text-xs font-medium uppercase">{day.slice(0, 3)}</span>
            <span className="mt-1 text-sm font-semibold">{day}</span>
            {isCompleted && (
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
            )}
          </button>
        );
      })}
    </div>
  );
}
