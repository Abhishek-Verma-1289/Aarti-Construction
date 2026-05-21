import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';

// Pages - lazy load to prevent import errors
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const LoginPage = React.lazy(() => import('./pages/LoginPage'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const ProjectsPage = React.lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = React.lazy(() => import('./pages/ProjectDetailPage'));
const ChangeRequestsPage = React.lazy(() => import('./pages/ChangeRequestsPage'));
const GalleryPage = React.lazy(() => import('./pages/GalleryPage'));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen bg-white dark:bg-gray-950">
    <div className="text-center">
      <div className="animate-spin mb-4">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full mx-auto"></div>
      </div>
      <p className="text-gray-600 dark:text-gray-400 font-medium">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <React.Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<LoginPage />} />
            
            {/* Customer Routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/my-projects" element={<ProjectsPage />} />
            <Route path="/project/:id" element={<ProjectDetailPage />} />
            <Route path="/change-requests" element={<ChangeRequestsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />

            {/* Coordinator Routes */}
            <Route path="/coordinator/dashboard" element={<Dashboard />} />
            <Route path="/coordinator/projects" element={<ProjectsPage />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/projects" element={<ProjectsPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </React.Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
