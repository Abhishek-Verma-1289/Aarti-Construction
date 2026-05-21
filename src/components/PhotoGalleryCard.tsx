import { Download, ExternalLink, X } from 'lucide-react';

interface PhotoGalleryCardProps {
  photo: {
    id: string;
    url: string;
    caption?: string;
    uploadedAt: string;
    stage: string;
  };
  onClose?: () => void;
}

export default function PhotoGalleryCard({ photo, onClose }: PhotoGalleryCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img src={photo.url} alt={photo.caption ?? photo.stage} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent" />
        {onClose && (
          <button onClick={onClose} className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 shadow-sm backdrop-blur">
            <X size={16} />
          </button>
        )}
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">{photo.caption ?? 'Progress update'}</p>
            <p className="text-xs text-slate-500">Stage: {photo.stage}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{new Date(photo.uploadedAt).toLocaleDateString()}</span>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex-1 py-2 text-sm"><Download size={16} /> Download</button>
          <button className="btn-secondary flex-1 py-2 text-sm"><ExternalLink size={16} /> Share</button>
        </div>
      </div>
    </div>
  );
}
