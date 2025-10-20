export default function ProjectsSection() {
  const projects = [
    {
      title: 'Enterprise Portal',
      description: 'Kompleksowa platforma B2B dla firm produkcyjnych',
      technologies: ['React', 'Node.js', 'PostgreSQL'],
      image: 'enterprise-portal'
    },
    {
      title: 'Mobile Banking App',
      description: 'Aplikacja mobilna do bankowości cyfrowej',
      technologies: ['React Native', 'Firebase', 'TypeScript'],
      image: 'mobile-banking'
    },
    {
      title: 'E-commerce Platform',
      description: 'Nowoczesna platforma sprzedażowa online',
      technologies: ['Next.js', 'Stripe', 'Tailwind'],
      image: 'ecommerce'
    },
    {
      title: 'FinTech Dashboard',
      description: 'Panel analityczny dla sektora finansowego',
      technologies: ['Vue.js', 'D3.js', 'AWS'],
      image: 'fintech-dashboard'
    }
  ];

  return (
    <section id="projekty" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Nasze projekty
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Project Image Placeholder */}
              <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-bold text-gray-400 opacity-50">
                    {project.title.split(' ')[0][0]}
                  </div>
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 group-hover:shadow-purple-500/25">
                  <span>Zobacz projekt</span>
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
