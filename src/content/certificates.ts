export interface CertificateText {
  en: string;
  es: string;
}

export interface Certificate {
  id: string;
  title: CertificateText;
  institution?: CertificateText;
  date: CertificateText;
  category: 'diploma' | 'certificate';
  image?: string;
  documentUrl?: string;
  verificationUrl?: string;
}

export const certificates: Certificate[] = [
  {
    id: 'first-html-page',
    title: { en: 'Creating the first HTML webpage', es: 'Creación de la primera página web HTML' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'June 9, 2026', es: '9 de junio de 2026' },
    category: 'certificate',
    image: '/certificates/first-html-page.png',
    documentUrl: '/certificates/first-html-page.png',
  },
  {
    id: 'responsible-ai-github-copilot',
    title: { en: 'Responsible AI with GitHub Copilot', es: 'IA responsable con GitHub Copilot' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'September 23, 2026', es: '23 de septiembre de 2026' },
    category: 'certificate',
    image: '/certificates/responsible-ai-github-copilot.png',
    documentUrl: '/certificates/responsible-ai-github-copilot.png',
  },
  {
    id: 'introduction-to-git',
    title: { en: 'Introduction to Git', es: 'Introducción a Git' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'December 5, 2026', es: '5 de diciembre de 2026' },
    category: 'certificate',
    image: '/certificates/introduction-to-git.png',
    documentUrl: '/certificates/introduction-to-git.png',
  },
  {
    id: 'web-accessibility-basics',
    title: { en: 'Web accessibility basics', es: 'Los aspectos básicos de la accesibilidad web' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'June 9, 2026', es: '9 de junio de 2026' },
    category: 'certificate',
    image: '/certificates/web-accessibility-basics.png',
    documentUrl: '/certificates/web-accessibility-basics.png',
  },
  {
    id: 'css-styling-web-page',
    title: { en: 'Using CSS styles on a webpage', es: 'Uso de estilos CSS en una página web' },
    institution: { en: 'Microsoft', es: 'Microsoft' },
    date: { en: 'June 9, 2026', es: '9 de junio de 2026' },
    category: 'certificate',
    image: '/certificates/css-styling-web-page.png',
    documentUrl: '/certificates/css-styling-web-page.png',
  },
  {
    id: 'registered-scrum-basics',
    title: { en: 'Registered Scrum Basics™', es: 'Registered Scrum Basics™' },
    institution: { en: 'Agile Education Program · Scrum Inc.', es: 'Agile Education Program · Scrum Inc.' },
    date: { en: 'October 27, 2026', es: '27 de octubre de 2026' },
    category: 'diploma',
    image: '/certificates/diploma-preview.png',
    documentUrl: '/certificates/diploma-angel-chacon.pdf',
  },
];
