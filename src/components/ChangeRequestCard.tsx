
import { ChevronRight, Sparkles } from 'lucide-react';
import type { ChangeRequest } from '../types';
import StatusBadge from './StatusBadge';

interface ChangeRequestCardProps {
  request: ChangeRequest;
  onClick?: () => void;
}

export default function ChangeRequestCard({ request, onClick }: ChangeRequestCardProps) {
  const accentMap = {
    approved: 'from-emerald-50 to-green-50 ring-emerald-100',
    rejected: 'from-rose-50 to-pink-50 ring-rose-100',
    'in-progress': 'from-sky-50 to-blue-50 ring-sky-100',
    pending: 'from-amber-50 to-orange-50 ring-amber-100',
    completed: 'from-emerald-50 to-teal-50 ring-emerald-100',
  } as const;

  const accent = accentMap[request.status as keyof typeof accentMap] ?? 'from-slate-50 to-white ring-slate-100';

  return (
    <button type="button" onClick={onClick} className={`card w-full text-left bg-gradient-to-br ${accent}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles size={16} className="text-primary-600" />
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{request.category}</span>
          </div>
          <h4 className="text-lg font-semibold text-slate-900">{request.title}</h4>
          <p className="mt-2 text-sm leading-6 text-slate-600">{request.description}</p>
        </div>
        <ChevronRight className="mt-1 text-slate-400" size={20} />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4">
        <div className="text-xs text-slate-500">{new Date(request.createdAt).toLocaleDateString()}</div>
        <StatusBadge status={request.status} size="sm" />
      </div>
    </button>
  );
}
