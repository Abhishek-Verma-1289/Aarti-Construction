import { Camera, CheckCircle2, FileText, MessageSquare, Sparkles } from 'lucide-react';
import type { Activity as ActivityType } from '../types';

interface ActivityFeedProps {
  activities: ActivityType[];
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  const getIcon = (type: ActivityType['type']) => {
    switch (type) {
      case 'photo-upload':
        return <Camera size={16} />;
      case 'stage-update':
        return <CheckCircle2 size={16} />;
      case 'note-added':
        return <FileText size={16} />;
      case 'request-created':
      case 'request-approved':
        return <MessageSquare size={16} />;
      default:
        return <Sparkles size={16} />;
    }
  };

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <div key={activity.id} className="relative flex gap-4">
          {index < activities.length - 1 && <div className="absolute left-[18px] top-10 h-full w-px bg-slate-200" />}
          <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
            {getIcon(activity.type)}
          </div>
          <div className="flex-1 pb-2 pt-0.5">
            <h4 className="font-semibold text-slate-900">{activity.title}</h4>
            <p className="mt-1 text-sm leading-6 text-slate-600">{activity.description}</p>
            <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
              <span>{activity.author.name}</span>
              <span>•</span>
              <span>{new Date(activity.timestamp).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
