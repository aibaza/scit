export type Lang = 'ro' | 'en';

export const SITE_URL = 'https://solutiicompleteit.ro';

export interface LandingCopy {
  langName: string;
  seo: {
    title: string;
    description: string;
  };
  ui: {
    openMenu: string;
    closeMenu: string;
    lightMode: string;
    darkMode: string;
    switchLanguage: string;
    ctaShort: string;
  };
  nav: {
    links: Array<{ href: string; label: string }>;
    cta: string;
  };
  hero: {
    badge: string;
    verb: string;
    noun: string;
    subtitle: string;
    cta: string;
    imageUrl: string;
    imageAlt: string;
  };
  features: {
    sectionTag: string;
    title: string;
    cards: [
      {
        title: string;
        description: string;
        labels: string[];
      },
      {
        title: string;
        description: string;
        feedLabel: string;
        feedMessages: string[];
      },
      {
        title: string;
        description: string;
        days: string[];
        saveLabel: string;
        labels: string[];
      }
    ];
  };
  philosophy: {
    title: string;
    smallLinePrefix: string;
    smallLineHighlight: string;
    largeLinePrefix: string;
    largeKeyword: string;
    largeLineSuffix: string;
    textureUrl: string;
    textureAlt: string;
  };
  protocol: {
    sectionTag: string;
    title: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  finalCta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    brandTagline: string;
    servicesTitle: string;
    services: string[];
    policyTitle: string;
    policies: string[];
    legal: string;
    status: string;
  };
}

const copy: Record<Lang, LandingCopy> = {
  ro: {
    langName: 'Română',
    seo: {
      title: 'Soluții Complete IT | Infrastructură, Datacenter și Securitate',
      description:
        'Soluții Complete IT construiește, securizează și administrează infrastructura IT a companiei tale: rețelistică, datacenter, monitorizare, suport și management predictiv.'
    },
    ui: {
      openMenu: 'Deschide meniul',
      closeMenu: 'Închide meniul',
      lightMode: 'Mod luminos',
      darkMode: 'Mod întunecat',
      switchLanguage: 'Schimbă limba',
      ctaShort: 'Audit'
    },
    nav: {
      links: [
        { href: '#servicii', label: 'Servicii' },
        { href: '#securitate', label: 'Securitate' },
        { href: '#protocol', label: 'Protocol' },
        { href: '#contact', label: 'Contact' }
      ],
      cta: 'Solicită o Evaluare a Infrastructurii'
    },
    hero: {
      badge: 'Soluții Complete IT',
      verb: 'Securizăm',
      noun: 'Viitorul Afacerii.',
      subtitle:
        'Construim, securizăm și administrăm infrastructura IT a afacerii tale, de la cablaj structurat la control operațional continuu.',
      cta: 'Programează un Audit Gratuit',
      imageUrl:
        'https://images.unsplash.com/photo-1683322499436-f4383dd59f5a?auto=format&fit=crop&w=1920&q=80',
      imageAlt:
        'Sală de control tehnologică și rack-uri industriale într-un datacenter modern.'
    },
    features: {
      sectionTag: 'Artefacte Funcționale',
      title: 'Ecosistem complet, securitate activă, consultanță predictivă.',
      cards: [
        {
          title: 'Ecosistem IT Complet',
          description:
            'Acoperim cap-coadă infrastructura tehnică: cablaj, servere, backup, stații, voce și suport operațional.',
          labels: ['Rețelistică & Cablaj', 'Servere & Backup', 'Suport End-User VoIP']
        },
        {
          title: 'Securitate la Nivel Înalt',
          description:
            'Fluxul de securitate rulează constant: monitorizare video, alarme, firewall, alerte și audit digital.',
          feedLabel: 'Live Feed',
          feedMessages: [
            '[SYS] Monitorizare activă...',
            '[ACT] Firewall configurat...',
            '[SEC] Sistem alarmă armat...',
            '[NET] Segmentare VLAN validată...',
            '[RSP] Politici backup sincronizate...'
          ]
        },
        {
          title: 'Consultanță Dedicată',
          description:
            'Definim arhitectura tehnică pentru următorii ani, cu mentenanță predictivă și planificare tactică.',
          days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
          saveLabel: 'Salvează Protocolul',
          labels: ['Audit periodic', 'Mentenanță predictivă', 'Arhitectură viitor']
        }
      ]
    },
    philosophy: {
      title: 'Manifestul',
      smallLinePrefix: 'Majoritatea firmelor de IT intervin doar când:',
      smallLineHighlight: 'sistemul a cedat deja.',
      largeLinePrefix: 'Noi construim infrastructuri care',
      largeKeyword: 'previn',
      largeLineSuffix: 'orice disrupție prin management proactiv.',
      textureUrl:
        'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2000&q=80',
      textureAlt: 'Textură brutalistă din beton industrial cu umbre dure.'
    },
    protocol: {
      sectionTag: 'Protocol Operațional',
      title: 'Arhivă de execuție: de la audit la suport continuu.',
      steps: [
        {
          number: '01',
          title: 'Audit & Proiectare',
          description:
            'Inventariem infrastructura, cartografiem riscurile și proiectăm un plan tehnic clar pe etape și costuri.'
        },
        {
          number: '02',
          title: 'Implementare & Securizare',
          description:
            'Punem în producție infrastructura, sisteme de control, segmentare și reguli de protecție fizică și digitală.'
        },
        {
          number: '03',
          title: 'Administrare & Suport Continuu',
          description:
            'Monitorizare zilnică, intervenții proactive, rapoarte executive și optimizare continuă a performanței.'
        }
      ]
    },
    finalCta: {
      title: 'Ai nevoie de infrastructură stabilă sau audit tehnic?',
      subtitle:
        'Echipa noastră evaluează complet infrastructura existentă și livrează un plan clar de securizare și scalare.',
      button: 'Solicită o Evaluare a Infrastructurii'
    },
    footer: {
      brandTagline:
        'Construim, securizăm și administrăm infrastructura IT a afacerii tale.',
      servicesTitle: 'Servicii',
      services: ['Rețelistică & Datacenter', 'Securitate fizică și digitală', 'Administrare infrastructură'],
      policyTitle: 'Politici',
      policies: ['Confidențialitate', 'Termeni de utilizare', 'Cookies'],
      legal: '© 2026 Soluții Complete IT. Toate drepturile rezervate.',
      status: 'System Operational'
    }
  },
  en: {
    langName: 'English',
    seo: {
      title: 'Soluții Complete IT | Infrastructure, Datacenter & Security',
      description:
        'Soluții Complete IT designs, secures, and manages your business infrastructure: networking, datacenter, monitoring, support, and predictive IT management.'
    },
    ui: {
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      switchLanguage: 'Switch language',
      ctaShort: 'Audit'
    },
    nav: {
      links: [
        { href: '#services', label: 'Services' },
        { href: '#security', label: 'Security' },
        { href: '#protocol', label: 'Protocol' },
        { href: '#contact', label: 'Contact' }
      ],
      cta: 'Request Infrastructure Assessment'
    },
    hero: {
      badge: 'Soluții Complete IT',
      verb: 'We Secure',
      noun: 'Business Continuity.',
      subtitle:
        'We build, secure, and operate your entire IT stack, from structured cabling to always-on control-room operations.',
      cta: 'Schedule a Free Audit',
      imageUrl:
        'https://images.unsplash.com/photo-1683322499436-f4383dd59f5a?auto=format&fit=crop&w=1920&q=80',
      imageAlt: 'Control room and industrial server racks inside a modern datacenter.'
    },
    features: {
      sectionTag: 'Functional Artifacts',
      title: 'Complete ecosystem, active security, predictive consulting.',
      cards: [
        {
          title: 'Complete IT Ecosystem',
          description:
            'End-to-end technical coverage: structured cabling, servers, backups, workstations, voice and operational support.',
          labels: ['Networking & Cabling', 'Servers & Backup', 'End-User VoIP Support']
        },
        {
          title: 'High-Level Security',
          description:
            'Security telemetry runs continuously: CCTV, alarm systems, firewall policy, alerting, and digital audits.',
          feedLabel: 'Live Feed',
          feedMessages: [
            '[SYS] Monitoring active...',
            '[ACT] Firewall policy deployed...',
            '[SEC] Alarm system armed...',
            '[NET] VLAN segmentation validated...',
            '[RSP] Backup rules synchronized...'
          ]
        },
        {
          title: 'Dedicated Consulting',
          description:
            'We architect long-term technical systems with predictive maintenance and tactical planning.',
          days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
          saveLabel: 'Save Protocol',
          labels: ['Periodic audit', 'Predictive maintenance', 'Future architecture']
        }
      ]
    },
    philosophy: {
      title: 'Manifesto',
      smallLinePrefix: 'Most IT vendors only intervene when:',
      smallLineHighlight: 'the system has already failed.',
      largeLinePrefix: 'We build infrastructures that',
      largeKeyword: 'prevent',
      largeLineSuffix: 'any disruption through proactive management.',
      textureUrl:
        'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2000&q=80',
      textureAlt: 'Brutalist concrete texture in low light.'
    },
    protocol: {
      sectionTag: 'Operational Protocol',
      title: 'Execution archive: from audit to continuous support.',
      steps: [
        {
          number: '01',
          title: 'Audit & Design',
          description:
            'We inventory your stack, map risk vectors, and design a staged technical execution plan with clear costs.'
        },
        {
          number: '02',
          title: 'Implementation & Hardening',
          description:
            'We deploy infrastructure, access control, segmentation, and physical/digital security baselines.'
        },
        {
          number: '03',
          title: 'Administration & Continuous Support',
          description:
            'Daily monitoring, proactive interventions, executive reporting, and ongoing performance optimization.'
        }
      ]
    },
    finalCta: {
      title: 'Need stable infrastructure or a technical audit?',
      subtitle:
        'Our team evaluates your existing environment and delivers a practical roadmap for security and scalability.',
      button: 'Request Infrastructure Assessment'
    },
    footer: {
      brandTagline: 'We build, secure, and manage your business IT infrastructure.',
      servicesTitle: 'Services',
      services: ['Networking & Datacenter', 'Physical and digital security', 'Infrastructure operations'],
      policyTitle: 'Policies',
      policies: ['Privacy', 'Terms', 'Cookies'],
      legal: '© 2026 Soluții Complete IT. All rights reserved.',
      status: 'System Operational'
    }
  }
};

export const getLandingCopy = (lang: Lang): LandingCopy => copy[lang] ?? copy.ro;
