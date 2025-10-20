export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">PP</span>
                </div>
                <span className="text-xl font-bold">PP Solutions</span>
              </div>

              <p className="text-gray-300 leading-relaxed mb-8 max-w-md">
                PP Solutions Prosta Spółka Akcyjna to nowoczesny software house dostarczający zaawansowane rozwiązania IT.
              </p>
            </div>

            {/* Legal Information */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Informacje prawne</h4>
              <div className="space-y-3">
                <p className="text-gray-300 text-sm">
                  PP Solutions Prosta Spółka Akcyjna
                </p>
                <p className="text-gray-300 text-sm">
                  NIP: 1234567890
                </p>
                <p className="text-gray-300 text-sm">
                  REGON: 123456789
                </p>
                <p className="text-gray-300 text-sm">
                  KRS: 0000123456
                </p>
              </div>
            </div>

            {/* Additional Info */}
            <div>
              <div className="mb-8">
                <div className="space-y-3">
                  <p className="text-gray-300 text-sm">
                    Kapitał zakładowy: 100 000 PLN
                  </p>
                  <p className="text-gray-300 text-sm">
                    Sąd Rejonowy dla m.st. Warszawy
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Useful Links */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h4 className="text-lg font-semibold mb-4">Przydatne linki</h4>
                <div className="flex flex-wrap gap-6">
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Polityka prywatności
                  </a>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Regulamin
                  </a>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                    RODO
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2025 PP Solutions Prosta Spółka Akcyjna. Wszelkie prawa zastrzeżone.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
