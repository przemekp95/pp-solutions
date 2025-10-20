'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import {
  setFilters,
  clearFilters,
  setSorting,
  updateRequest,
  deleteRequest,
  setSelectedRequest
} from '@/store/slices/projectRequestsSlice';
import { ProjectRequest, ProjectRequestsState } from '@/types';

export default function ProjectRequestsDashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const { requests, filteredRequests, filters, sortBy, sortOrder } = useSelector(
    (state: RootState) => state.projectRequests
  );

  const displayRequests = filteredRequests.length > 0 ? filteredRequests : requests;

  const handleStatusChange = (id: string, status: ProjectRequest['status']) => {
    dispatch(updateRequest({ id, updates: { status } }));
  };

  const handlePriorityChange = (id: string, priority: ProjectRequest['priority']) => {
    dispatch(updateRequest({ id, updates: { priority } }));
  };

  const handleDeleteRequest = (id: string) => {
    if (confirm('Czy na pewno chcesz usunąć to zgłoszenie?')) {
      dispatch(deleteRequest(id));
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: ProjectRequest['status']) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: ProjectRequest['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Dashboard zgłoszeń projektowych</h3>
        <p className="text-gray-600">
          Zarządzaj zgłoszeniami od klientów i śledź status projektów.
        </p>
      </div>

      {/* Filters and Controls */}
      <div className="mb-6 p-4 bg-gray-50 rounded-xl">
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={filters.status || ''}
              onChange={(e) => dispatch(setFilters({ ...filters, status: e.target.value as ProjectRequest['status'] || undefined }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Wszystkie</option>
              <option value="new">Nowe</option>
              <option value="in-progress">W trakcie</option>
              <option value="completed">Ukończone</option>
              <option value="cancelled">Anulowane</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priorytet
            </label>
            <select
              value={filters.priority || ''}
              onChange={(e) => dispatch(setFilters({ ...filters, priority: e.target.value as ProjectRequest['priority'] || undefined }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Wszystkie</option>
              <option value="high">Wysoki</option>
              <option value="medium">Średni</option>
              <option value="low">Niski</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sortuj według
            </label>
            <select
              value={sortBy}
              onChange={(e) => dispatch(setSorting({ sortBy: e.target.value as ProjectRequestsState['sortBy'], sortOrder }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="createdAt">Data utworzenia</option>
              <option value="priority">Priorytet</option>
              <option value="clientName">Nazwa klienta</option>
              <option value="projectName">Nazwa projektu</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => dispatch(clearFilters())}
              className="w-full px-4 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors"
            >
              Wyczyść filtry
            </button>
          </div>
        </div>
      </div>

      {/* Requests Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Klient</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Projekt</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Priorytet</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Data</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Akcje</th>
            </tr>
          </thead>
          <tbody>
            {displayRequests.map((request) => (
              <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4">
                  <div>
                    <div className="font-semibold text-gray-900">{request.clientName}</div>
                    <div className="text-sm text-gray-600">{request.clientEmail}</div>
                    {request.companyName && (
                      <div className="text-sm text-gray-500">{request.companyName}</div>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div>
                    <div className="font-semibold text-gray-900">{request.projectName}</div>
                    <div className="text-sm text-gray-600">{request.description.substring(0, 60)}...</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <select
                    value={request.status}
                    onChange={(e) => handleStatusChange(request.id, e.target.value as ProjectRequest['status'])}
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(request.status)}`}
                  >
                    <option value="new">Nowe</option>
                    <option value="in-progress">W trakcie</option>
                    <option value="completed">Ukończone</option>
                    <option value="cancelled">Anulowane</option>
                  </select>
                </td>
                <td className="py-4 px-4">
                  <select
                    value={request.priority}
                    onChange={(e) => handlePriorityChange(request.id, e.target.value as ProjectRequest['priority'])}
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(request.priority)}`}
                  >
                    <option value="low">Niski</option>
                    <option value="medium">Średni</option>
                    <option value="high">Wysoki</option>
                  </select>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-600">
                    {formatDate(request.createdAt)}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => dispatch(setSelectedRequest(request))}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      Szczegóły
                    </button>
                    <button
                      onClick={() => handleDeleteRequest(request.id)}
                      className="px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-lg hover:bg-red-200 transition-colors"
                    >
                      Usuń
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {displayRequests.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Brak zgłoszeń</h3>
          <p className="text-gray-600">
            {requests.length === 0 ? 'Nie ma jeszcze żadnych zgłoszeń projektowych.' : 'Brak zgłoszeń pasujących do wybranych filtrów.'}
          </p>
        </div>
      )}
    </div>
  );
}
