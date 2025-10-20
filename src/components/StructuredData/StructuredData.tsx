export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PP Solutions Prosta Spółka Akcyjna",
    "legalName": "PP Solutions Prosta Spółka Akcyjna",
    "url": "https://ppsolutions.pl",
    "logo": "https://ppsolutions.pl/logo.png",
    "description": "Doświadczony software house specjalizujący się w tworzeniu zaawansowanych aplikacji webowych i mobilnych. 10+ lat doświadczenia, 150+ zrealizowanych projektów.",
    "foundingDate": "2014",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ul. Przykładowa 123",
      "addressLocality": "Warszawa",
      "postalCode": "00-000",
      "addressCountry": "PL"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+48-123-456-789",
      "contactType": "customer service",
      "email": "kontakt@ppsolutions.pl"
    },
    "sameAs": [
      "https://linkedin.com/company/pp-solutions"
    ],
    "serviceType": [
      "Software Development",
      "Web Applications",
      "Mobile Applications",
      "IT Consulting",
      "Cloud Solutions"
    ],
    "areaServed": "PL",
    "knowsAbout": [
      "React",
      "Node.js",
      "TypeScript",
      "Next.js",
      "React Native",
      "Vue.js",
      "Angular",
      "Python",
      "Java",
      "PHP"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
