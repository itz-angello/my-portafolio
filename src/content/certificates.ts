export interface CertificateText {
  en: string;
  es: string;
}

export interface Certificate {
  id: string;
  title: CertificateText;
  summary: CertificateText;
  institution?: CertificateText;
  date: CertificateText;
  category: 'diploma' | 'certificate';
  orientation?: 'portrait' | 'landscape';
  image?: string;
  highResolutionImage?: string;
  credentialId?: string;
  documentUrl?: string;
  verificationUrl?: string;
}

export const certificates: Certificate[] = [
  {
    id: 'first-html-page',
    title: { en: 'Creating the first HTML webpage', es: 'Creación de la primera página web HTML' },
    summary: { en: 'First steps with HTML structure and the elements used to build a webpage.', es: 'Primeros pasos con la estructura HTML y los elementos para crear una página web.' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'June 9, 2026', es: '9 de junio de 2026' },
    category: 'certificate',
    orientation: 'landscape',
    image: '/certificates/first-html-page.png',
    highResolutionImage: '/certificates/first-html-page-hd.png',
    documentUrl: '/certificates/first-html-page.png',
  },
  {
    id: 'responsible-ai-github-copilot',
    title: { en: 'Responsible AI with GitHub Copilot', es: 'IA responsable con GitHub Copilot' },
    summary: { en: 'Responsible AI principles and safe practices when working with GitHub Copilot.', es: 'Principios de IA responsable y buenas prácticas al trabajar con GitHub Copilot.' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'September 23, 2026', es: '23 de septiembre de 2026' },
    category: 'certificate',
    orientation: 'landscape',
    image: '/certificates/responsible-ai-github-copilot.png',
    highResolutionImage: '/certificates/responsible-ai-github-copilot-hd.png',
    documentUrl: '/certificates/responsible-ai-github-copilot.png',
  },
  {
    id: 'introduction-to-git',
    title: { en: 'Introduction to Git', es: 'Introducción a Git' },
    summary: { en: 'Fundamentals of version control, repositories, commits and everyday Git workflows.', es: 'Fundamentos de control de versiones, repositorios, commits y flujos de trabajo con Git.' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'December 5, 2026', es: '5 de diciembre de 2026' },
    category: 'certificate',
    orientation: 'landscape',
    image: '/certificates/introduction-to-git.png',
    highResolutionImage: '/certificates/introduction-to-git-hd.png',
    documentUrl: '/certificates/introduction-to-git.png',
  },
  {
    id: 'web-accessibility-basics',
    title: { en: 'Web accessibility basics', es: 'Los aspectos básicos de la accesibilidad web' },
    summary: { en: 'Core accessibility practices that make websites easier to use for more people.', es: 'Prácticas esenciales de accesibilidad para facilitar el uso de sitios web a más personas.' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'June 9, 2026', es: '9 de junio de 2026' },
    category: 'certificate',
    orientation: 'landscape',
    image: '/certificates/web-accessibility-basics.png',
    highResolutionImage: '/certificates/web-accessibility-basics-hd.png',
    documentUrl: '/certificates/web-accessibility-basics.png',
  },
  {
    id: 'css-styling-web-page',
    title: { en: 'Using CSS styles on a webpage', es: 'Uso de estilos CSS en una página web' },
    summary: { en: 'Using CSS rules to style and organize the appearance of a webpage.', es: 'Uso de reglas CSS para diseñar y organizar la apariencia de una página web.' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'June 9, 2026', es: '9 de junio de 2026' },
    category: 'certificate',
    orientation: 'landscape',
    image: '/certificates/css-styling-web-page.png',
    highResolutionImage: '/certificates/css-styling-web-page-hd.png',
    documentUrl: '/certificates/css-styling-web-page.png',
  },
  {
    id: 'registered-scrum-basics',
    title: { en: 'Registered Scrum Basics™', es: 'Registered Scrum Basics™' },
    summary: { en: 'An introduction to Scrum principles and the framework for organizing collaborative work.', es: 'Introducción a los principios de Scrum y a su marco para organizar el trabajo colaborativo.' },
    institution: { en: 'Agile Education Program · Scrum Inc.', es: 'Agile Education Program · Scrum Inc.' },
    date: { en: 'October 27, 2026', es: '27 de octubre de 2026' },
    category: 'diploma',
    orientation: 'landscape',
    image: '/certificates/diploma-preview.png',
    highResolutionImage: '/certificates/diploma-preview-hd.png',
    credentialId: 'RSB-5249468',
    documentUrl: '/certificates/diploma-angel-chacon.pdf',
  },
];
