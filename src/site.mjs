// Personal and site configuration for Dev John (John Mwaura)
export const LOCATION = 'Kenya';
export const ORIGIN = 'https://devjohn.site';
export const AREAS = ['Kenya', 'Uganda', 'Tanzania', 'Nigeria', 'United States', 'Canada', 'United Kingdom'];

// Centralized social links configuration
export const SOCIAL_LINKS = {
  github: 'https://github.com/MarcusKE-dev',
  linkedin: 'https://www.linkedin.com/in/john-mwaura-dev/',
  instagram: 'https://www.instagram.com/_marcus_ke/',
  tiktok: 'https://www.tiktok.com/@dev_john',
  facebook: 'https://www.facebook.com/profile.php?id=100081004425828'
};

export const SERVICES = [
  'Website design',
  'Website development',
  'Website redesign',
  'Website maintenance',
  'Website optimization',
  'Website repairs and troubleshooting',
  'Website migration',
  'Landing page design',
  'Hosting and domain setup',
  'Full-stack product development',
  'API architecture and systems integration',
  'E-commerce and payment platforms',
  'WhatsApp automation and customer workflows',
  'Dashboards and internal operations systems',
  'Performance engineering and technical SEO',
  'Cloud deployment and DevOps',
  'Public sector and civic-tech platforms'
];

export function entities() {
  return [
    {
      '@type': 'Person',
      '@id': ORIGIN + '/#john',
      name: 'John Mwaura',
      alternateName: ['Dev John', 'Dev.John'],
      jobTitle: 'Independent full-stack, web and software developer',
      url: ORIGIN + '/',
      image: ORIGIN + '/images/portfolio-photo.png',
      email: 'mwaura.ke.john@gmail.com',
      sameAs: [
        SOCIAL_LINKS.github,
        SOCIAL_LINKS.linkedin,
        SOCIAL_LINKS.instagram,
        SOCIAL_LINKS.tiktok,
        SOCIAL_LINKS.facebook
      ],
      knowsAbout: SERVICES,
      worksFor: { '@id': 'https://abcsystems.co.ke/#organization' },
      address: { '@type': 'PostalAddress', addressCountry: 'KE', addressLocality: 'Nairobi' }
    },
    {
      '@type': 'WebSite',
      '@id': ORIGIN + '/#website',
      name: 'Dev John',
      alternateName: ['John Mwaura'],
      url: ORIGIN + '/',
      inLanguage: 'en',
      publisher: { '@id': ORIGIN + '/#john' }
    },
    {
      '@type': ['ProfessionalService', 'Service'],
      '@id': ORIGIN + '/#business',
      name: 'Dev John',
      url: ORIGIN + '/',
      image: ORIGIN + '/images/portfolio-photo.png',
      provider: { '@id': ORIGIN + '/#john' },
      serviceType: SERVICES,
      areaServed: AREAS.map(name => ({ '@type': 'Country', name })),
      priceRange: 'KSh 10,000+ / $100+',
      email: 'mwaura.ke.john@gmail.com',
      telephone: '+254741104469',
      address: { '@type': 'PostalAddress', addressCountry: 'KE', addressLocality: 'Nairobi' }
    },
    {
      '@type': 'Organization',
      '@id': 'https://abcsystems.co.ke/#organization',
      name: 'ABC Systems',
      url: 'https://abcsystems.co.ke',
      founder: { '@id': ORIGIN + '/#john' },
      address: { '@type': 'PostalAddress', addressCountry: 'KE', addressLocality: 'Nairobi' }
    }
  ];
}
