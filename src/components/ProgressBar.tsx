interface ProgressBarProps {
  percentage: number;
  label?: string;
  showLabel?: boolean;
  color?: 'blue' | 'green' | 'amber' | 'violet';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export default function ProgressBar({
  percentage,
  label,
  showLabel = true,
  color = 'blue',
  size = 'md',
}: ProgressBarProps) {
  const clamped = Math.min(Math.max(percentage, 0), 100);

  const colorClasses = {
    blue: 'from-primary-600 to-sky-500',
    green: 'from-emerald-500 to-green-400',
    amber: 'from-amber-500 to-orange-400',
    violet: 'from-violet-500 to-fuchsia-400',
  };

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  return (
    <div className="space-y-2">
      {showLabel && (
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-600">{label}</span>
          <span className="text-sm font-semibold text-slate-900">{clamped}%</span>
        </div>
      )}
      <div className={`relative w-full overflow-hidden rounded-full bg-slate-100 ${heightClasses[size]}`}>
        <div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${colorClasses[color]} transition-all duration-700 ease-out`}
          style={{ width: `${clamped}%` }}
        >
          <div className="absolute inset-0 animate-pulse bg-white/30" />
        </div>
      </div>
    </div>
  );
}
