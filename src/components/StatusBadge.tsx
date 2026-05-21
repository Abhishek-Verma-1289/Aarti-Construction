import { CheckCircle2, Clock3, AlertTriangle, BadgeInfo, Construction } from 'lucide-react';
import type { ComponentType } from 'react';
import type { ProjectStatus, RequestStatus, ConstructionStage } from '../types';

interface StatusBadgeProps {
  status: ProjectStatus | RequestStatus | ConstructionStage | 'completed' | 'in-progress' | 'pending';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export default function StatusBadge({ status, size = 'md', showIcon = true }: StatusBadgeProps) {
  const normalized = status.replace('_', '-') as string;

  const config = {
    completed: { label: 'Completed', className: 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200', icon: CheckCircle2 },
    'in-progress': { label: 'In Progress', className: 'bg-sky-100 text-sky-700 ring-1 ring-sky-200', icon: Construction },
    pending: { label: 'Pending', className: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200', icon: Clock3 },
    delayed: { label: 'Delayed', className: 'bg-rose-100 text-rose-700 ring-1 ring-rose-200', icon: AlertTriangle },
    planning: { label: 'Planning', className: 'bg-violet-100 text-violet-700 ring-1 ring-violet-200', icon: BadgeInfo },
    foundation: { label: 'Foundation', className: 'bg-cyan-100 text-cyan-700 ring-1 ring-cyan-200', icon: Construction },
    structure: { label: 'Structure', className: 'bg-blue-100 text-blue-700 ring-1 ring-blue-200', icon: Construction },
    'walls-plastering': { label: 'Plastering', className: 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-200', icon: Construction },
    electrical: { label: 'Electrical', className: 'bg-sky-100 text-sky-700 ring-1 ring-sky-200', icon: Construction },
    painting: { label: 'Painting', className: 'bg-orange-100 text-orange-700 ring-1 ring-orange-200', icon: Construction },
    interior: { label: 'Interior', className: 'bg-fuchsia-100 text-fuchsia-700 ring-1 ring-fuchsia-200', icon: Construction },
    inspection: { label: 'Inspection', className: 'bg-lime-100 text-lime-700 ring-1 ring-lime-200', icon: BadgeInfo },
    delivery: { label: 'Delivery', className: 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200', icon: CheckCircle2 },
    approved: { label: 'Approved', className: 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200', icon: CheckCircle2 },
    rejected: { label: 'Rejected', className: 'bg-rose-100 text-rose-700 ring-1 ring-rose-200', icon: AlertTriangle },
    'request-pending': { label: 'Pending', className: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200', icon: Clock3 },
  } as const;

  const entry = (config as Record<string, { label: string; className: string; icon: ComponentType<{ size?: number }> }>)[normalized] || config.pending;
  const Icon = entry.icon;

  const sizeClasses = {
    sm: 'px-2.5 py-1 text-[11px]',
    md: 'px-3 py-1.5 text-xs',
    lg: 'px-4 py-2 text-sm',
  };

  return (
    <span className={`badge ${entry.className} ${sizeClasses[size]}`}>
      {showIcon && <Icon size={size === 'sm' ? 13 : size === 'md' ? 14 : 16} />}
      {entry.label}
    </span>
  );
}
