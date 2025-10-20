// Typy dla Redux store

export interface ProjectRequest {
  id: string;
  clientName: string;
  clientEmail: string;
  companyName?: string;
  projectType: 'web' | 'mobile' | 'consulting' | 'cloud' | 'other';
  projectName: string;
  description: string;
  budget?: string;
  timeline?: string;
  technologies?: string[];
  status: 'new' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  notes?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'client';
  } | null;
}

export interface UIState {
  isLoading: boolean;
  error: string | null;
  success: string | null;
  activeModal: string | null;
}

export interface ProjectRequestsState {
  requests: ProjectRequest[];
  filteredRequests: ProjectRequest[];
  selectedRequest: ProjectRequest | null;
  filters: {
    status?: ProjectRequest['status'];
    priority?: ProjectRequest['priority'];
    projectType?: ProjectRequest['projectType'];
  };
  sortBy: 'createdAt' | 'priority' | 'clientName' | 'projectName';
  sortOrder: 'asc' | 'desc';
}
