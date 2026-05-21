import { CheckCircle2, Circle, Clock3 } from 'lucide-react';
import type { ProgressTimeline } from '../types';
import StatusBadge from './StatusBadge';
import ProgressBar from './ProgressBar';

interface TimelineTrackerProps {
  items: ProgressTimeline[];
  vertical?: boolean;
}

const labels: Record<ProgressTimeline['stage'], string> = {
  planning: 'Planning',
  foundation: 'Foundation',
  structure: 'Structure',
  'walls-plastering': 'Walls & Plastering',
  electrical: 'Electrical',
  painting: 'Painting',
  interior: 'Interior',
  inspection: 'Inspection',
  delivery: 'Delivery',
};

export default function TimelineTracker({ items, vertical = true }: TimelineTrackerProps) {
  if (vertical) {
    return (
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.stage} className="relative pl-14">
            {index < items.length - 1 && (
              <div className="absolute left-[23px] top-10 h-full w-px bg-gradient-to-b from-primary-200 to-slate-200" />
            )}
            <div className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              {item.status === 'completed' ? (
                <CheckCircle2 className="text-emerald-500" />
              ) : item.status === 'in-progress' ? (
                <Clock3 className="animate-pulse text-primary-500" />
              ) : (
                <Circle className="text-slate-300" />
              )}
            </div>

            <div className="card py-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-base font-semibold text-slate-900">{labels[item.stage]}</h4>
                  <p className="text-xs text-slate-500">Construction stage</p>
                </div>
                <StatusBadge status={item.status} size="sm" />
              </div>
              <ProgressBar percentage={item.completionPercentage} label="Progress" color={item.status === 'completed' ? 'green' : item.status === 'in-progress' ? 'blue' : 'amber'} />
              {(item.startDate || item.endDate) && (
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                  {item.startDate && <span>Start: {item.startDate}</span>}
                  {item.endDate && <span>End: {item.endDate}</span>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div key={item.stage} className="card text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
            {item.status === 'completed' ? <CheckCircle2 /> : item.status === 'in-progress' ? <Clock3 /> : <Circle />}
          </div>
          <h4 className="text-sm font-semibold text-slate-900">{labels[item.stage]}</h4>
          <p className="mt-1 text-xs text-slate-500">{item.completionPercentage}% complete</p>
        </div>
      ))}
    </div>
  );
}
