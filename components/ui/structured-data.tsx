'use client'

export function StructuredData() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "ACEM - Academia del Centro de Estudiantes de Medicina",
    "alternateName": "ACEM",
    "description": "Academia preuniversitaria con más de 60 años de experiencia preparando estudiantes para UNMSM. Especialistas en Medicina Humana y todas las carreras universitarias.",
    "url": "https://acem.edu.pe",
    "logo": "https://acem.edu.pe/logo-acem.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jr. Cangallo 770",
      "addressLocality": "Lima",
      "addressCountry": "PE"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+51-955-198-789",
      "contactType": "customer service",
      "availableLanguage": "Spanish"
    },
    "sameAs": [
      "https://acem.edu.pe"
    ],
    "educationalCredentialAwarded": "Preparación Preuniversitaria",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Cursos de Preparación",
      "itemListElement": [
        {
          "@type": "Course",
          "name": "Preparación para Medicina Humana UNMSM",
          "description": "Curso especializado para ingreso a Medicina Humana en la Universidad Nacional Mayor de San Marcos"
        }
      ]
    }
  };

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ACEM",
    "url": "https://acem.edu.pe",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://acem.edu.pe/?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationData)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteData)
        }}
      />
    </>
  );
}