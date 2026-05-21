import type { ReactNode } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: number;
  color?: 'blue' | 'green' | 'violet' | 'amber' | 'rose';
  onClick?: () => void;
}

export default function StatCard({ label, value, icon, trend, color = 'blue', onClick }: StatCardProps) {
  const colorClasses = {
    blue: 'from-primary-50 to-sky-50 text-primary-700 ring-primary-100',
    green: 'from-emerald-50 to-green-50 text-emerald-700 ring-emerald-100',
    violet: 'from-violet-50 to-fuchsia-50 text-violet-700 ring-violet-100',
    amber: 'from-amber-50 to-orange-50 text-amber-700 ring-amber-100',
    rose: 'from-rose-50 to-pink-50 text-rose-700 ring-rose-100',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="card group w-full text-left"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <div className="mt-2 flex items-end gap-3">
            <h3 className="text-3xl font-semibold tracking-tight text-slate-900">{value}</h3>
            {trend !== undefined && (
              <span className={`inline-flex items-center gap-1 text-sm font-semibold ${trend >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {trend >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {Math.abs(trend)}%
              </span>
            )}
          </div>
        </div>
        <div className={`rounded-2xl bg-gradient-to-br p-3 ring-1 ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </button>
  );
}
