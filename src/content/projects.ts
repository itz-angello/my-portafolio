export type ProjectLanguage = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface Project {
  slug: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  longDescription?: LocalizedText;
  technologies: string[];
  featured: boolean;
  category?: ProjectCategory;
  role?: LocalizedText;
  year?: number;
  image?: string;
  imageAlt?: LocalizedText;
  url?: string;
  repo?: string;
  caseStudy?: {
    problem?: LocalizedText;
    solution?: LocalizedText;
    result?: LocalizedText;
  };
}

export type ProjectCategory = 'personal' | 'client' | 'learning';

export const projectLabels: Record<ProjectLanguage, { visitSite: string; repository: string }> = {
  en: { visitSite: 'Visit site', repository: 'Repository' },
  es: { visitSite: 'Ver sitio', repository: 'Repositorio' },
};

export const projects: Project[] = [
  {
    slug: 'webforge',
    featured: true,
    category: 'personal',
    name: { en: 'WebForge', es: 'WebForge' },
    shortDescription: {
      en: 'A digital studio for small businesses and modern entrepreneurs.',
      es: 'Estudio digital para pequeños negocios y emprendedores modernos.',
    },
    longDescription: {
      en: 'My personal digital studio, focused on web platforms and digital tools for small businesses and modern entrepreneurs.',
      es: 'Mi estudio digital personal, enfocado en plataformas web y herramientas digitales para pequeños negocios y emprendedores modernos.',
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'SEO'],
    url: 'https://webforge-rosy.vercel.app/',
    image: '/project-webforge-preview.svg',
    imageAlt: {
      en: 'WebForge homepage preview',
      es: 'Vista previa de la página de inicio de WebForge',
    },
  },
  {
    slug: 'cafe-radar',
    featured: true,
    category: 'personal',
    name: { en: 'Cafe Radar', es: 'Cafe Radar' },
    shortDescription: {
      en: 'Find nearby cafés by location, distance, hours, Wi-Fi, and terrace access.',
      es: 'Encuentra cafeterías por ubicación, distancia, horario, Wi-Fi y terraza.',
    },
    longDescription: {
      en: 'A location-based café finder with map exploration and filters for the kind of stop you want.',
      es: 'Buscador de cafeterías por ubicación, con mapa y filtros para encontrar el lugar que buscas.',
    },
    technologies: ['Web design', 'Frontend'],
    url: 'https://cafe-radar-seven.vercel.app/',
    image: '/project-cafe-radar-preview.svg',
    imageAlt: {
      en: 'Cafe Radar project preview illustration',
      es: 'Ilustración de vista previa del proyecto Cafe Radar',
    },
  },
  {
    slug: 'chapinstock',
    featured: true,
    category: 'client',
    name: { en: 'Chapin Stock', es: 'Chapin Stock' },
    shortDescription: {
      en: 'An inventory dashboard for managing products, categories, prices, and stock levels.',
      es: 'Panel de inventario para administrar productos, categorías, precios y existencias.',
    },
    longDescription: {
      en: 'A store inventory tool with product search, stock alerts, and movement history.',
      es: 'Herramienta de inventario con búsqueda de productos, alertas de existencias e historial de movimientos.',
    },
    technologies: ['TypeScript', 'React', 'Inventory management', 'UX'],
    url: 'https://chapinstock.vercel.app/',
    image: '/project-chapin-preview.svg',
    imageAlt: {
      en: 'Chapin Stock project preview illustration',
      es: 'Ilustración de vista previa del proyecto Chapin Stock',
    },
    caseStudy: {
      problem: { en: 'Inventory', es: 'Inventario' },
      solution: { en: 'Inventory organization', es: 'Organización en inventario' },
    },
  },
];

/*
 * Example project with a bundled capture and live URL:
 *
 * import workshopCapture from '../assets/projects/workshop.webp';
 * {
 *   slug: 'mi-proyecto',
 *   featured: false,
 *   category: 'personal', // 'personal' | 'client' | 'learning'
 *   role: { en: 'Frontend development', es: 'Desarrollo frontend' },
 *   year: 2026,
 *   name: { en: 'My project', es: 'Mi proyecto' },
 *   shortDescription: { en: 'Short sentence.', es: 'Frase breve.' },
 *   longDescription: { en: 'Optional details.', es: 'Detalles opcionales.' },
 *   technologies: ['React', 'TypeScript'],
 *   image: workshopCapture,
 *   imageAlt: { en: 'Workshop project dashboard', es: 'Panel del proyecto de taller' },
 *   url: 'https://example.com',
 *   repo: 'https://github.com/example/project',
 * }
 */
