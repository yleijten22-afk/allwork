/* ============================================
   All-Work Services — Site Configuratie
   ============================================ */

const SITE_CONFIG = {

  brand: {
    name: 'All-Work Services',
    logoText: {
      before: 'All-',
      accent: 'Work',
      after: ' Services',
    },
    tagline: 'Uw specialist voor badkamer renovaties en complete renovaties.',
    foundedYear: '2014',
  },

  contact: {
    phone: '06 - 12 34 56 78',
    phoneWhatsapp: '31612345678',
    email: 'info@allworkservices.nl',
    region: 'Zuid-Holland',
    regionSub: 'Rotterdam, Dordrecht & omstreken',
  },

  stats: {
    customers: '200+',
    experience: '10+',
    rating: '4.9',
    reviewCount: '60+',
  },

  nav: [
    { label: 'Home',      href: 'index.html',    key: 'home'     },
    { label: 'Over Ons',  href: 'about.html',    key: 'about'    },
    { label: 'Diensten',  href: 'services.html', key: 'services' },
    { label: 'Projecten', href: 'projects.html', key: 'projects' },
    { label: 'Blog',      href: 'blog.html',     key: 'blog'     },
    { label: 'Offerte',   href: 'quote.html',    key: 'quote'    },
  ],

  services: [
    { label: 'Badkamer Renovatie',  href: 'dienst-badkamer-renovatie.html'  },
    { label: 'Toilet Renovatie',    href: 'dienst-toilet-renovatie.html'    },
    { label: 'Complete Renovatie',  href: 'dienst-complete-renovatie.html'  },
  ],

  quoteHref:  'quote.html',
  quoteLabel: 'Gratis Adviesgesprek',

  copyrightYear: new Date().getFullYear(),
};
