'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';
import Navigation from '@/components/Navigation/Navigation';
import ProjectRequestForm from '@/components/ProjectRequestForm/ProjectRequestForm';
import ProjectRequestsDashboard from '@/components/ProjectRequestsDashboard/ProjectRequestsDashboard';
import Footer from '@/components/Footer/Footer';

export default function ProjectRequestsPage() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            {/* Page Header */}
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                System zgłoszeń projektowych
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Demonstracja wykorzystania Redux w zarządzaniu zgłoszeniami projektowymi.
                Klienci mogą zgłaszać projekty, a firma może nimi zarządzać w czasie rzeczywistym.
              </p>
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Project Request Form */}
              <div>
                <ProjectRequestForm />
              </div>

              {/* Project Requests Dashboard */}
              <div>
                <ProjectRequestsDashboard />
              </div>
            </div>

            {/* Redux Benefits Section */}
            <div className="mt-20 bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Dlaczego Redux w tej aplikacji?
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Zarządzanie stanem</h3>
                  <p className="text-gray-600 text-sm">
                    Centralne zarządzanie zgłoszeniami, filtrami i statusami projektów
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Wielu użytkowników</h3>
                  <p className="text-gray-600 text-sm">
                    Współpraca zespołu nad zgłoszeniami w czasie rzeczywistym
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Analizy i raporty</h3>
                  <p className="text-gray-600 text-sm">
                    Generowanie raportów i statystyk z danych Redux
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Skalowalność</h3>
                  <p className="text-gray-600 text-sm">
                    Łatwe dodawanie nowych funkcjonalności i rozszerzeń
                  </p>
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
