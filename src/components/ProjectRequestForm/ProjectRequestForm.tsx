'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { addRequest } from '@/store/slices/projectRequestsSlice';
import { ProjectRequest } from '@/types';

interface ProjectRequestFormData {
  clientName: string;
  clientEmail: string;
  companyName: string;
  projectType: ProjectRequest['projectType'];
  projectName: string;
  description: string;
  budget: string;
  timeline: string;
  technologies: string[];
}

const initialFormData: ProjectRequestFormData = {
  clientName: '',
  clientEmail: '',
  companyName: '',
  projectType: 'web',
  projectName: '',
  description: '',
  budget: '',
  timeline: '',
  technologies: [],
};

export default function ProjectRequestForm() {
  const dispatch = useDispatch<AppDispatch>();
  const [formData, setFormData] = useState<ProjectRequestFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTechnologyChange = (tech: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      technologies: checked
        ? [...prev.technologies, tech]
        : prev.technologies.filter(t => t !== tech)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await dispatch(addRequest({
        clientName: formData.clientName,
        clientEmail: formData.clientEmail,
        companyName: formData.companyName || undefined,
        projectType: formData.projectType,
        projectName: formData.projectName,
        description: formData.description,
        budget: formData.budget || undefined,
        timeline: formData.timeline || undefined,
        technologies: formData.technologies.length > 0 ? formData.technologies : undefined,
        priority: 'medium',
      }));

      setIsSuccess(true);
      setFormData(initialFormData);

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting project request:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const technologies = [
    'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'PHP', 'Java',
    'React Native', 'Flutter', 'TypeScript', 'PostgreSQL', 'MongoDB',
    'AWS', 'Docker', 'Stripe', 'Firebase'
  ];

  if (isSuccess) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Zgłoszenie zostało wysłane!</h3>
          <p className="text-gray-600 mb-6">
            Dziękujemy za zgłoszenie projektu. Skontaktujemy się z Tobą w ciągu 24 godzin.
          </p>
          <button
            onClick={() => setIsSuccess(false)}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Wyślij kolejne zgłoszenie
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Zgłoś swój projekt</h3>
        <p className="text-gray-600">
          Opisz nam swój projekt, a my przygotujemy dla Ciebie indywidualną ofertę.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Dane kontaktowe */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Imię i nazwisko *
            </label>
            <input
              type="text"
              name="clientName"
              value={formData.clientName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Jan Kowalski"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adres e-mail *
            </label>
            <input
              type="email"
              name="clientEmail"
              value={formData.clientEmail}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="jan@firma.pl"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nazwa firmy
          </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="Nazwa firmy Sp. z o.o."
          />
        </div>

        {/* Szczegóły projektu */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Typ projektu *
            </label>
            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              required
            >
              <option value="web">Aplikacja webowa</option>
              <option value="mobile">Aplikacja mobilna</option>
              <option value="consulting">Konsulting IT</option>
              <option value="cloud">Rozwiązania chmurowe</option>
              <option value="other">Inne</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nazwa projektu *
            </label>
            <input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Moja aplikacja"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Opis projektu *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
            placeholder="Opisz swój projekt, jego cele, funkcjonalności..."
            required
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Budżet projektu
            </label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="">Wybierz budżet</option>
              <option value="10 000 - 25 000 PLN">10 000 - 25 000 PLN</option>
              <option value="25 000 - 50 000 PLN">25 000 - 50 000 PLN</option>
              <option value="50 000 - 100 000 PLN">50 000 - 100 000 PLN</option>
              <option value="100 000+ PLN">100 000+ PLN</option>
              <option value="do negocjacji">Do negocjacji</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Planowany termin realizacji
            </label>
            <select
              name="timeline"
              value={formData.timeline}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <option value="">Wybierz termin</option>
              <option value="1 miesiąc">1 miesiąc</option>
              <option value="2-3 miesiące">2-3 miesiące</option>
              <option value="3-6 miesięcy">3-6 miesięcy</option>
              <option value="6+ miesięcy">6+ miesięcy</option>
              <option value="elastyczny">Elastyczny</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Preferowane technologie (opcjonalne)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {technologies.map(tech => (
              <label key={tech} className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.technologies.includes(tech)}
                  onChange={(e) => handleTechnologyChange(tech, e.target.checked)}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{tech}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Wysyłanie zgłoszenia...
            </div>
          ) : (
            'Wyślij zgłoszenie projektu'
          )}
        </button>
      </form>
    </div>
  );
}
