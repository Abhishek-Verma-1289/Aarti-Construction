import { CalendarDays, Eye, MapPin, Sparkles, Users2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';
import StatusBadge from './StatusBadge';
import ProgressBar from './ProgressBar';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
  isClickable?: boolean;
}

export default function ProjectCard({ project, onClick, isClickable = true }: ProjectCardProps) {
  const daysRemaining = Math.ceil((new Date(project.estimatedDeliveryDate).getTime() - Date.now()) / 86400000);
  const propertyLabel = project.property.type.replace(/-/g, ' ');

  const content = (
    <>
      <div className="relative -mx-6 -mt-6 overflow-hidden rounded-t-3xl">
        <img
          src={project.coverImage}
          alt={project.projectName}
          className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
          <Eye size={14} /> Clickable preview
        </div>
      </div>

      <div className="mb-5 rounded-3xl bg-gradient-to-br from-primary-50 via-white to-emerald-50 p-4 ring-1 ring-slate-200">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{propertyLabel}</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">{project.projectName}</h3>
            <p className="mt-1 text-sm text-slate-500">{project.property.name}</p>
          </div>
          <StatusBadge status={project.status} size="sm" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
        <div className="flex items-center gap-2"><MapPin size={16} className="text-primary-600" /> {project.property.city}</div>
        <div className="flex items-center gap-2"><Users2 size={16} className="text-emerald-600" /> {project.customer.name.split(' ')[0]}</div>
        <div className="flex items-center gap-2"><CalendarDays size={16} className="text-violet-600" /> {daysRemaining > 0 ? `${daysRemaining} days left` : 'Overdue'}</div>
        <div className="flex items-center gap-2"><Sparkles size={16} className="text-amber-600" /> {project.priority} priority</div>
      </div>

      <div className="mt-5">
        <ProgressBar percentage={project.completionPercentage} label="Completion" color={project.status === 'completed' ? 'green' : project.status === 'delayed' ? 'amber' : 'blue'} />
      </div>

      {project.customizations.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.customizations.slice(0, 3).map((item) => (
            <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{item}</span>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">Barebone delivery selected — interiors handled by customer.</div>
      )}
    </>
  );

  if (isClickable) {
    return (
      <Link to={`/project/${project.id}`} onClick={onClick} className="card group block h-full overflow-hidden p-0">
        <div className="p-6">
          {content}
        </div>
      </Link>
    );
  }

  return (
    <div onClick={onClick} className="card group h-full cursor-pointer overflow-hidden p-0">
      <div className="p-6">
        {content}
      </div>
    </div>
  );
}
