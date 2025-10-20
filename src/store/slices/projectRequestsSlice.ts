import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProjectRequest, ProjectRequestsState } from '@/types';

const initialState: ProjectRequestsState = {
  requests: [
    // Przykładowe dane dla demonstracji
    {
      id: '1',
      clientName: 'Jan Kowalski',
      clientEmail: 'jan@przykladowafirma.pl',
      companyName: 'Przykladowa Firma Sp. z o.o.',
      projectType: 'web',
      projectName: 'Platforma e-commerce',
      description: 'Potrzebujemy nowoczesnej platformy e-commerce z integracją płatności online i systemem zarządzania zamówieniami.',
      budget: '50 000 - 100 000 PLN',
      timeline: '3-4 miesiące',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      status: 'new',
      priority: 'high',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Klient pilnie potrzebuje oferty'
    },
    {
      id: '2',
      clientName: 'Anna Nowak',
      clientEmail: 'anna@startup.pl',
      companyName: 'StartupTech',
      projectType: 'mobile',
      projectName: 'Aplikacja mobilna dla restauracji',
      description: 'Aplikacja do zamawiania jedzenia online z systemem lojalnościowym i powiadomieniami push.',
      budget: '30 000 - 50 000 PLN',
      timeline: '2-3 miesiące',
      technologies: ['React Native', 'Firebase', 'Stripe'],
      status: 'in-progress',
      priority: 'medium',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      assignedTo: 'PP Solutions Team',
      notes: 'W trakcie analizy wymagań'
    }
  ],
  filteredRequests: [],
  selectedRequest: null,
  filters: {},
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

const projectRequestsSlice = createSlice({
  name: 'projectRequests',
  initialState,
  reducers: {
    addRequest: (state, action: PayloadAction<Omit<ProjectRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>>) => {
      const newRequest: ProjectRequest = {
        ...action.payload,
        id: Date.now().toString(),
        status: 'new',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.requests.unshift(newRequest);
      state.filteredRequests = state.requests;
    },

    updateRequest: (state, action: PayloadAction<{ id: string; updates: Partial<ProjectRequest> }>) => {
      const { id, updates } = action.payload;
      const requestIndex = state.requests.findIndex(req => req.id === id);
      if (requestIndex !== -1) {
        state.requests[requestIndex] = {
          ...state.requests[requestIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        state.filteredRequests = state.requests;
      }
    },

    deleteRequest: (state, action: PayloadAction<string>) => {
      state.requests = state.requests.filter(req => req.id !== action.payload);
      state.filteredRequests = state.requests;
      if (state.selectedRequest?.id === action.payload) {
        state.selectedRequest = null;
      }
    },

    setSelectedRequest: (state, action: PayloadAction<ProjectRequest | null>) => {
      state.selectedRequest = action.payload;
    },

    setFilters: (state, action: PayloadAction<ProjectRequestsState['filters']>) => {
      state.filters = action.payload;
      state.filteredRequests = state.requests.filter(request => {
        if (action.payload.status && request.status !== action.payload.status) return false;
        if (action.payload.priority && request.priority !== action.payload.priority) return false;
        if (action.payload.projectType && request.projectType !== action.payload.projectType) return false;
        return true;
      });
    },

    clearFilters: (state) => {
      state.filters = {};
      state.filteredRequests = state.requests;
    },

    setSorting: (state, action: PayloadAction<{ sortBy: ProjectRequestsState['sortBy']; sortOrder: ProjectRequestsState['sortOrder'] }>) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;

      const requestsToSort = state.filters ? state.filteredRequests : state.requests;

      requestsToSort.sort((a, b) => {
        let aValue: string | number = a[action.payload.sortBy];
        let bValue: string | number = b[action.payload.sortBy];

        if (action.payload.sortBy === 'createdAt') {
          aValue = new Date(aValue as string).getTime();
          bValue = new Date(bValue as string).getTime();
        }

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        if (action.payload.sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });

      if (state.filters) {
        state.filteredRequests = requestsToSort;
      } else {
        state.requests = requestsToSort;
      }
    },
  },
});

export const {
  addRequest,
  updateRequest,
  deleteRequest,
  setSelectedRequest,
  setFilters,
  clearFilters,
  setSorting,
} = projectRequestsSlice.actions;

export default projectRequestsSlice.reducer;
