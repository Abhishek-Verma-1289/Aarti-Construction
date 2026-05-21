import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { Navbar, Sidebar, ProjectCard } from '../components';
import { mockProjects } from '../data/mockData';
import type { PropertyType, ProjectStatus } from '../types';

const chips = ['all', 'barebone', 'semi-finished', 'fully-finished', 'apartment', 'villa', 'villament'] as const;
const statuses = ['all', 'planning', 'in-progress', 'completed', 'delayed'] as const;

export default function ProjectsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<PropertyType | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | 'all'>('all');

  const filtered = useMemo(() => mockProjects.filter((project) => {
    const matchesSearch = `${project.projectName} ${project.property.city} ${project.customer.name}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || project.property.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  }), [searchQuery, selectedType, selectedStatus]);

  return (
    <div className="page-shell min-h-screen">
      <Navbar toggleSidebar={() => setSidebarOpen((v) => !v)} isSidebarOpen={sidebarOpen} currentPage="Projects" />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} userRole="customer" />

      <main className="lg:pl-72">
        <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card mb-6 bg-gradient-to-r from-white to-primary-50">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Project tracker</p>
                <h1 className="mt-2 text-4xl font-semibold text-slate-900">All property orders</h1>
                <p className="mt-2 max-w-2xl text-slate-600">Filter apartments, villas, villaments, barebone deliveries, and completed homes with a polished interface.</p>
              </div>
              <div className="rounded-3xl bg-white p-4 ring-1 ring-slate-200">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Showing</p>
                <p className="mt-1 text-3xl font-semibold text-slate-900">{filtered.length}</p>
                <p className="text-sm text-slate-500">projects in this view</p>
              </div>
            </div>
          </motion.div>

          <div className="card mb-6">
            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative">
                <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by project, city, customer..."
                  className="input-field pl-11"
                />
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-slate-50 p-2 text-sm text-slate-500">
                <Filter size={16} />
                Use the chips below to filter the list
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSelectedType(chip as PropertyType | 'all')}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${selectedType === chip ? 'bg-primary-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {chip === 'all' ? 'All Types' : chip.replace(/-/g, ' ')}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status as ProjectStatus | 'all')}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${selectedStatus === status ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {status === 'all' ? 'All Status' : status.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          ) : (
            <div className="card py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-50 text-primary-700">
                <Search size={28} />
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">No projects match the filters</h3>
              <p className="mt-2 text-slate-500">Try a different property type or clear the search box.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
