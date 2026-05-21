import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Camera, CheckCircle2, Clock3, FolderOpen, Sparkles, TrendingUp, Eye } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar } from 'recharts';
import { Navbar, Sidebar, StatCard, ProjectCard, ActivityFeed, ProgressBar, FloatingImageModal } from '../components';
import { mockActivities, mockDashboardStats, mockPhotos, mockProjects } from '../data/mockData';
import dashboardImage from '../assets/demo/dashboard.jpg';

const progressData = [
  { month: 'Jan', value: 35 },
  { month: 'Feb', value: 42 },
  { month: 'Mar', value: 51 },
  { month: 'Apr', value: 62 },
  { month: 'May', value: 74 },
  { month: 'Jun', value: 81 },
];

const typeData = [
  { name: 'Villa', count: 2 },
  { name: 'Apartment', count: 1 },
  { name: 'Villament', count: 1 },
  { name: 'Barebone', count: 1 },
  { name: 'Semi', count: 1 },
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [preview, setPreview] = useState<{ title: string; image: string; caption?: string } | null>(null);
  const ongoingProjects = mockProjects.filter((p) => p.status === 'in-progress' || p.status === 'delayed').slice(0, 3);
  const highlightedPhoto = mockPhotos[0];

  return (
    <div className="page-shell min-h-screen">
      <Navbar toggleSidebar={() => setSidebarOpen((v) => !v)} isSidebarOpen={sidebarOpen} currentPage="Dashboard" />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} userRole="customer" />

      <main className="lg:pl-72">
        <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6">
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="card overflow-hidden bg-gradient-to-br from-primary-600 via-sky-500 to-cyan-400 text-white">
              <div className="grid gap-6 lg:grid-cols-[1fr_0.78fr]">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Welcome back, Rajesh</p>
                  <h2 className="mt-3 text-4xl font-semibold tracking-tight">Everything about your home construction in one place.</h2>
                  <p className="mt-4 max-w-xl text-white/85">
                    See progress, photos, delivery estimates, and customer requests without switching between calls and spreadsheets.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <button type="button" onClick={() => setPreview({ title: 'Dashboard highlight', image: dashboardImage, caption: 'A bright dashboard preview with on-site progress visuals.' })} className="rounded-3xl bg-white/15 p-4 text-left backdrop-blur-xl transition hover:bg-white/20">
                      <div className="flex items-center gap-2 text-sm text-white/85">
                        <Eye size={16} /> Click to preview
                      </div>
                      <p className="mt-2 text-lg font-semibold">Dashboard visual</p>
                    </button>
                    <div className="rounded-3xl bg-white/15 p-4 backdrop-blur-xl">
                      <p className="text-sm text-white/80">Next delivery estimate</p>
                      <p className="mt-2 text-4xl font-semibold">28 Feb</p>
                      <p className="mt-2 text-sm text-white/75">Sunrise Heights - Unit A</p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPreview({ title: 'On-site construction view', image: dashboardImage, caption: 'Bright daylight scene for the hero dashboard block.' })}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-white/30"
                >
                  <img src={dashboardImage} alt="dashboard preview" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                    Tap to enlarge
                  </div>
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Latest photo</p>
                    <h3 className="text-xl font-semibold text-slate-900">{highlightedPhoto.caption}</h3>
                  </div>
                  <Camera className="text-primary-600" />
                </div>
                <button type="button" onClick={() => setPreview({ title: highlightedPhoto.caption ?? highlightedPhoto.stage, image: highlightedPhoto.url, caption: `Stage: ${highlightedPhoto.stage}` })} className="mt-4 block overflow-hidden rounded-2xl">
                  <img src={highlightedPhoto.url} alt={highlightedPhoto.caption ?? highlightedPhoto.stage} className="h-44 w-full object-cover transition duration-500 hover:scale-105" />
                </button>
              </div>
              <div className="card">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Current project completion</p>
                    <h3 className="text-xl font-semibold text-slate-900">Overall progress</h3>
                  </div>
                  <TrendingUp className="text-emerald-600" />
                </div>
                <ProgressBar percentage={74} label="Projects across the portfolio" color="green" />
              </div>
            </div>
          </motion.section>

          <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Total Projects" value={mockDashboardStats.totalProjects} icon={<FolderOpen size={22} />} trend={12} color="blue" />
            <StatCard label="Ongoing Projects" value={mockDashboardStats.ongoingProjects} icon={<Clock3 size={22} />} trend={6} color="violet" />
            <StatCard label="Completed" value={mockDashboardStats.completedProjects} icon={<CheckCircle2 size={22} />} trend={18} color="green" />
            <StatCard label="Delayed" value={mockDashboardStats.delayedProjects} icon={<CalendarDays size={22} />} trend={-4} color="amber" />
            <StatCard label="Pending Requests" value={mockDashboardStats.pendingChangeRequests} icon={<Sparkles size={22} />} trend={2} color="rose" />
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="card">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">Construction momentum</h3>
                  <p className="text-sm text-slate-500">A simple demo trend for the homepage dashboard look.</p>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressData}>
                    <defs>
                      <linearGradient id="fillProgress" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Area type="monotone" dataKey="value" stroke="#0ea5e9" fill="url(#fillProgress)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <h3 className="text-2xl font-semibold text-slate-900">Property mix</h3>
              <p className="mt-1 text-sm text-slate-500">Demo categories the platform can manage.</p>
              <div className="mt-5 h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={typeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Bar dataKey="count" fill="#22c55e" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-slate-900">Ongoing projects</h3>
                <span className="text-sm text-slate-500">{ongoingProjects.length} shown</span>
              </div>
              <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                {ongoingProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-2xl font-semibold text-slate-900">Recent activity</h3>
                <p className="mt-1 text-sm text-slate-500">Live-style updates for the project flow.</p>
                <div className="mt-5">
                  <ActivityFeed activities={mockActivities} />
                </div>
              </div>

              <div className="card">
                <h3 className="text-2xl font-semibold text-slate-900">Photo snapshots</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {mockPhotos.slice(1, 5).map((photo) => (
                    <button key={photo.id} type="button" onClick={() => setPreview({ title: photo.caption ?? photo.stage, image: photo.url, caption: `Stage: ${photo.stage}` })} className="overflow-hidden rounded-2xl">
                      <img src={photo.url} alt={photo.caption ?? photo.stage} className="h-36 w-full object-cover transition duration-500 hover:scale-105" />
                    </button>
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
