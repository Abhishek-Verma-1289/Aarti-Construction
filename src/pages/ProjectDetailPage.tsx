import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Camera, MapPin, MessageSquarePlus, Ruler } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Navbar, Sidebar, TimelineTracker, ProgressBar, StatusBadge, PhotoGalleryCard, ChangeRequestCard, FloatingImageModal } from '../components';
import { mockChangeRequests, mockPhotos, mockProgressTimelines, mockProjects } from '../data/mockData';

export default function ProjectDetailPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [preview, setPreview] = useState<{ title: string; image: string; caption?: string } | null>(null);
  const { id } = useParams();
  const project = useMemo(() => mockProjects.find((item) => item.id === id) ?? mockProjects[0], [id]);
  const timeline = mockProgressTimelines[project.id] ?? [];
  const photos = mockPhotos.filter((photo) => photo.projectId === project.id);
  const requests = mockChangeRequests.filter((req) => req.projectId === project.id);

  return (
    <div className="page-shell min-h-screen">
      <Navbar toggleSidebar={() => setSidebarOpen((v) => !v)} isSidebarOpen={sidebarOpen} currentPage="Project Details" />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} userRole="customer" />

      <main className="lg:pl-72">
        <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6">
          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden bg-gradient-to-br from-white to-primary-50">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <StatusBadge status={project.status} />
                <h1 className="mt-4 text-4xl font-semibold text-slate-900">{project.projectName}</h1>
                <p className="mt-3 max-w-2xl text-slate-600">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ring-1 ring-slate-200"><MapPin size={16} /> {project.property.city}</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ring-1 ring-slate-200"><Ruler size={16} /> {project.property.area} sq ft</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ring-1 ring-slate-200"><CalendarDays size={16} /> Delivery {project.estimatedDeliveryDate}</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl bg-white p-5 ring-1 ring-slate-200">
                  <p className="text-sm text-slate-500">Completion</p>
                  <p className="mt-2 text-4xl font-semibold text-slate-900">{project.completionPercentage}%</p>
                  <div className="mt-4"><ProgressBar percentage={project.completionPercentage} color="green" /></div>
                </div>
                <img src={project.coverImage ?? photos[0]?.url ?? mockPhotos[0].url} alt={project.projectName} className="h-56 w-full rounded-3xl object-cover" />
              </div>
            </div>
          </motion.section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="card">
              <h2 className="text-2xl font-semibold text-slate-900">Construction timeline</h2>
              <p className="mt-2 text-sm text-slate-500">Each stage is tracked separately so barebone and finished orders do not block each other.</p>
              <div className="mt-6"><TimelineTracker items={timeline} /></div>
            </div>

            <div className="space-y-6">
              <div className="card">
                <h2 className="text-2xl font-semibold text-slate-900">Project summary</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">Property type</p><p className="mt-2 text-lg font-semibold text-slate-900">{project.property.type.replace(/-/g, ' ')}</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">Customer</p><p className="mt-2 text-lg font-semibold text-slate-900">{project.customer.name}</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">Coordinator</p><p className="mt-2 text-lg font-semibold text-slate-900">{project.coordinator.name}</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">Budget used</p><p className="mt-2 text-lg font-semibold text-slate-900">₹{project.spent.toLocaleString()}</p></div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">Customer requests</h2>
                    <p className="text-sm text-slate-500">Interior and layout changes stay visible in the project.</p>
                  </div>
                  <MessageSquarePlus className="text-primary-600" />
                </div>
                <div className="mt-5 space-y-4">
                  {requests.length > 0 ? requests.map((request) => <ChangeRequestCard key={request.id} request={request} />) : <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">No requests yet.</div>}
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">Photo progress</h2>
                    <p className="text-sm text-slate-500">Demo images replace empty space and make the UI feel alive.</p>
                  </div>
                  <Camera className="text-emerald-600" />
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {photos.map((photo) => (
                    <motion.div key={photo.id} whileHover={{ y: -4 }} onClick={() => setPreview({ title: photo.caption ?? photo.stage, image: photo.url, caption: `Stage: ${photo.stage}` })} className="cursor-pointer">
                      <PhotoGalleryCard photo={photo} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <FloatingImageModal open={Boolean(preview)} title={preview?.title ?? ''} image={preview?.image ?? ''} caption={preview?.caption} onClose={() => setPreview(null)} />
    </div>
  );
}
