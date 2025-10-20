export default function ServicesSection() {
  const services = [
    {
      title: 'Aplikacje webowe',
      description: 'Tworzymy responsywne i wydajne aplikacje internetowe wykorzystujące najnowsze technologie.',
      icon: (
        <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none">
          <rect width="56" height="56" rx="14" className="fill-gradient-to-br from-blue-400 to-cyan-400" />
          <path d="M16 20h8m-8 8h12m-12 8h16" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <rect x="12" y="16" width="32" height="24" rx="2" stroke="white" strokeWidth="2" />
        </svg>
      ),
      gradient: 'from-blue-400 to-cyan-400'
    },
    {
      title: 'Aplikacje mobilne',
      description: 'Projektujemy i wdrażamy aplikacje mobilne na iOS i Android.',
      icon: (
        <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none">
          <rect width="56" height="56" rx="14" className="fill-gradient-to-br from-purple-400 to-pink-400" />
          <rect x="14" y="12" width="28" height="32" rx="4" stroke="white" strokeWidth="2" />
          <circle cx="28" cy="38" r="2" fill="white" />
          <rect x="20" y="18" width="16" height="2" rx="1" fill="white" />
        </svg>
      ),
      gradient: 'from-purple-400 to-pink-400'
    },
    {
      title: 'Konsulting IT',
      description: 'Oferujemy doradztwo technologiczne i audyty systemów informatycznych.',
      icon: (
        <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none">
          <rect width="56" height="56" rx="14" className="fill-gradient-to-br from-orange-400 to-red-400" />
          <circle cx="28" cy="20" r="6" stroke="white" strokeWidth="2" />
          <path d="M16 38v-2a8 8 0 0 1 8-8h8a8 8 0 0 1 8 8v2" stroke="white" strokeWidth="2" />
          <path d="M28 32v8" stroke="white" strokeWidth="2" />
        </svg>
      ),
      gradient: 'from-orange-400 to-red-400'
    },
    {
      title: 'Rozwiązania chmurowe',
      description: 'Pomagamy migrować i zarządzać infrastrukturą w chmurze.',
      icon: (
        <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none">
          <rect width="56" height="56" rx="14" className="fill-gradient-to-br from-green-400 to-teal-400" />
          <path d="M14 32c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="white" strokeWidth="2" />
          <path d="M14 32h8c0 4.418 3.582 8 8 8s8-3.582 8-8h8v8c0 4.418-3.582 8-8 8H22c-4.418 0-8-3.582-8-8v-8z" stroke="white" strokeWidth="2" />
        </svg>
      ),
      gradient: 'from-green-400 to-teal-400'
    }
  ];

  return (
    <section id="uslugi" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Nasze usługi
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl p-8 h-full border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 transform hover:-translate-y-2">
                {/* Icon */}
                <div className="mb-6">
                  {service.icon}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Hover indicator */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center text-blue-600 font-semibold">
                    <span>Dowiedz się więcej</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
