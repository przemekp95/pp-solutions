export default function AboutSection() {
  return (
    <section id="o-nas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                O nas
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                PP Solutions to doświadczony software house specjalizujący się w tworzeniu zaawansowanych rozwiązań informatycznych. Z pasją realizujemy projekty dla firm z różnych branż, dostarczając innowacyjne technologie i wsparcie na każdym etapie współpracy.
              </p>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Experience Card */}
            <div className="group">
              <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                {/* Icon placeholder */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>

                <div className="space-y-2">
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    10+
                  </div>
                  <div className="text-lg font-semibold text-gray-700">
                    Lat doświadczenia
                  </div>
                </div>
              </div>
            </div>

            {/* Projects Card */}
            <div className="group">
              <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                {/* Icon placeholder */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>

                <div className="space-y-2">
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    150+
                  </div>
                  <div className="text-lg font-semibold text-gray-700">
                    Zrealizowanych projektów
                  </div>
                </div>
              </div>
            </div>

            {/* Clients Card */}
            <div className="group">
              <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                {/* Icon placeholder */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>

                <div className="space-y-2">
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    80+
                  </div>
                  <div className="text-lg font-semibold text-gray-700">
                    Zadowolonych klientów
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
