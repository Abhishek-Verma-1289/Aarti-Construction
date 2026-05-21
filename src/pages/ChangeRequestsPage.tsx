import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareHeart, Search } from 'lucide-react';
import { Navbar, Sidebar, ChangeRequestCard } from '../components';
import { mockChangeRequests } from '../data/mockData';
import type { RequestStatus } from '../types';

const filters = ['all', 'pending', 'approved', 'rejected', 'in-progress', 'completed'] as const;

export default function ChangeRequestsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<RequestStatus | 'all'>('all');

  const items = useMemo(() => mockChangeRequests.filter((request) => {
    const matchesSearch = `${request.title} ${request.description} ${request.category}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || request.status === selectedStatus;
    return matchesSearch && matchesStatus;
  }), [search, selectedStatus]);

  return (
    <div className="page-shell min-h-screen">
      <Navbar toggleSidebar={() => setSidebarOpen((v) => !v)} isSidebarOpen={sidebarOpen} currentPage="Change Requests" />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} userRole="customer" />

      <main className="lg:pl-72">
        <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card mb-6 bg-gradient-to-r from-white to-amber-50">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Change requests</p>
                <h1 className="mt-2 text-4xl font-semibold text-slate-900">Keep interior changes visible</h1>
                <p className="mt-2 max-w-2xl text-slate-600">Customers can request layout, lighting, painting, and material changes while the house is under construction.</p>
              </div>
              <div className="hidden rounded-3xl bg-white p-4 ring-1 ring-slate-200 md:block">
                <MessageSquareHeart size={30} className="text-primary-600" />
              </div>
            </div>
          </motion.div>

          <div className="card mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search requests..." className="input-field pl-11" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button key={filter} type="button" onClick={() => setSelectedStatus(filter as RequestStatus | 'all')} className={`rounded-full px-4 py-2 text-sm font-medium transition ${selectedStatus === filter ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {filter === 'all' ? 'All Status' : filter.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((request) => <ChangeRequestCard key={request.id} request={request} />)}
          </div>
        </div>
      </main>
    </div>
  );
}
