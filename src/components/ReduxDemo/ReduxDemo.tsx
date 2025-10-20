'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { login, logout } from '@/store/slices/authSlice';
import { clearFilters } from '@/store/slices/projectRequestsSlice';

export default function ReduxDemo() {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { requests } = useSelector((state: RootState) => state.projectRequests);

  const handleLogin = () => {
    dispatch(login({
      id: '1',
      name: 'Jan Kowalski',
      email: 'jan@ppsolutions.pl',
      role: 'admin'
    }));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleClearAllFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Redux Demo</h3>

      <div className="space-y-6">
        {/* Authentication Demo */}
        <div className="p-4 bg-gray-50 rounded-xl">
          <h4 className="font-semibold text-gray-900 mb-3">Autoryzacja</h4>
          <div className="space-y-3">
            <div className="text-sm">
              <span className="font-medium">Status: </span>
              <span className={isAuthenticated ? 'text-green-600' : 'text-red-600'}>
                {isAuthenticated ? 'Zalogowany' : 'Niezalogowany'}
              </span>
            </div>

            {user && (
              <div className="text-sm space-y-1">
                <div><span className="font-medium">Użytkownik:</span> {user.name}</div>
                <div><span className="font-medium">Email:</span> {user.email}</div>
                <div><span className="font-medium">Rola:</span> {user.role}</div>
              </div>
            )}

            <div className="flex gap-2">
              {!isAuthenticated ? (
                <button
                  onClick={handleLogin}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Zaloguj jako Admin
                </button>
              ) : (
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition-colors"
                >
                  Wyloguj
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Project Requests Demo */}
        <div className="p-4 bg-gray-50 rounded-xl">
          <h4 className="font-semibold text-gray-900 mb-3">Zgłoszenia projektowe</h4>
          <div className="space-y-3">
            <div className="text-sm">
              <span className="font-medium">Liczba zgłoszeń: </span>
              <span className="text-blue-600 font-bold">{requests.length}</span>
            </div>

            <div className="text-sm">
              <span className="font-medium">Statusy: </span>
              {Object.entries(
                requests.reduce((acc, req) => {
                  acc[req.status] = (acc[req.status] || 0) + 1;
                  return acc;
                }, {} as Record<string, number>)
              ).map(([status, count]) => (
                <span key={status} className="ml-2 text-xs bg-gray-200 px-2 py-1 rounded">
                  {status}: {count}
                </span>
              ))}
            </div>

            <button
              onClick={handleClearAllFilters}
              className="px-4 py-2 bg-gray-600 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition-colors"
            >
              Wyczyść wszystkie filtry
            </button>
          </div>
        </div>

        {/* Redux Benefits */}
        <div className="p-4 bg-blue-50 rounded-xl">
          <h4 className="font-semibold text-gray-900 mb-3">Korzyści z Redux w tej aplikacji:</h4>
          <ul className="text-sm space-y-2 text-gray-700">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Centralne zarządzanie stanem zgłoszeń</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Synchronizacja między komponentami w czasie rzeczywistym</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Łatwe debugowanie i śledzenie zmian stanu</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Skalowalność dla przyszłych funkcjonalności</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
