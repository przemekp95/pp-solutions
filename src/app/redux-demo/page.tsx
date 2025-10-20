'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';
import Navigation from '@/components/Navigation/Navigation';
import ReduxDemo from '@/components/ReduxDemo/ReduxDemo';
import Footer from '@/components/Footer/Footer';

export default function ReduxDemoPage() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="pt-24 pb-20">
          <div className="max-w-4xl mx-auto px-6 sm:px-8">
            {/* Page Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Redux w praktyce
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Zobacz jak Redux Toolkit ułatwia zarządzanie złożonym stanem aplikacji.
                Interaktywny przykład pokazuje rzeczywiste zastosowanie w systemie zgłoszeń projektowych.
              </p>
            </div>

            {/* Redux Demo Component */}
            <ReduxDemo />

            {/* Technical Details */}
            <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Architektura Redux</h2>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Store</h3>
                  <p className="text-gray-600 text-sm">
                    Centralne miejsce przechowywania stanu aplikacji
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Actions</h3>
                  <p className="text-gray-600 text-sm">
                    Funkcje opisujące zmiany w stanie aplikacji
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Reducers</h3>
                  <p className="text-gray-600 text-sm">
                    Czyste funkcje aktualizujące stan na podstawie akcji
                  </p>
                </div>
              </div>

              <div className="mt-12 p-6 bg-gray-50 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Implementacja w tej aplikacji:</h3>
                <div className="grid md:grid-cols-2 gap-6 text-sm">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Slice'y Redux:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• <code className="bg-gray-200 px-1 rounded">authSlice</code> - zarządzanie autoryzacją</li>
                      <li>• <code className="bg-gray-200 px-1 rounded">projectRequestsSlice</code> - zgłoszenia projektowe</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Funkcjonalności:</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Dodawanie nowych zgłoszeń</li>
                      <li>• Filtrowanie i sortowanie</li>
                      <li>• Zarządzanie statusami</li>
                      <li>• Autoryzacja użytkowników</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </Provider>
  );
}
