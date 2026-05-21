export type PropertyType = 'barebone' | 'semi-finished' | 'fully-finished' | 'apartment' | 'villa' | 'villament';
export type ProjectStatus = 'planning' | 'in-progress' | 'completed' | 'delayed';
export type ConstructionStage = 'planning' | 'foundation' | 'structure' | 'walls-plastering' | 'electrical' | 'painting' | 'interior' | 'inspection' | 'delivery';
export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'in-progress' | 'completed';
export type UserRole = 'customer' | 'coordinator' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  type: PropertyType;
  area: number; // in sq ft
  plotNumber?: string;
  coordinates?: { lat: number; lng: number };
}

export interface Project {
  id: string;
  projectName: string;
  property: Property;
  customer: User;
  coordinator: User;
  status: ProjectStatus;
  currentStage: ConstructionStage;
  completionPercentage: number;
  startDate: string;
  estimatedDeliveryDate: string;
  actualDeliveryDate?: string;
  budget: number;
  spent: number;
  description: string;
  coverImage?: string;
  customizations: string[];
  delayDays?: number;
  priority: 'high' | 'medium' | 'low';
}

export interface ProgressTimeline {
  stage: ConstructionStage;
  status: 'completed' | 'in-progress' | 'pending';
  startDate?: string;
  endDate?: string;
  completionPercentage: number;
  notes?: string;
}

export interface Photo {
  id: string;
  projectId: string;
  url: string;
  stage: ConstructionStage;
  uploadedBy: User;
  uploadedAt: string;
  caption?: string;
  beforeAfter?: 'before' | 'after';
}

export interface ChangeRequest {
  id: string;
  projectId: string;
  requestedBy: User;
  title: string;
  description: string;
  category: string;
  status: RequestStatus;
  createdAt: string;
  approvedBy?: User;
  approvalDate?: string;
  notes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'stage-update' | 'photo-upload' | 'delivery-change' | 'request-update' | 'delay' | 'handover';
  title: string;
  message: string;
  projectId: string;
  read: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalProjects: number;
  ongoingProjects: number;
  completedProjects: number;
  delayedProjects: number;
  pendingChangeRequests: number;
}

export interface Activity {
  id: string;
  projectId: string;
  type: 'stage-update' | 'photo-upload' | 'note-added' | 'request-created' | 'request-approved';
  title: string;
  description: string;
  author: User;
  timestamp: string;
  relatedData?: any;
}
