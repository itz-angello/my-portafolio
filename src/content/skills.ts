export type SkillCategory = 'languages' | 'tools' | 'craft';
export type SkillIcon = 'html5' | 'css-tailwind' | 'javascript' | 'typescript' | 'react-vite' | 'git' | 'github' | 'responsive' | 'restoration' | 'performance';

export interface Skill {
  id: string;
  name: { en: string; es: string };
  shortName?: { en: string; es: string };
  group: SkillCategory;
  icon: SkillIcon;
  summary: { en: string; es: string };
  description: { en: string; es: string };
  related: string[];
  usage?: { en: string; es: string };
}

export const skills: Skill[] = [
  {
    id: 'html', name: { en: 'HTML5', es: 'HTML5' }, group: 'languages', icon: 'html5', related: ['css', 'javascript', 'responsive'],
    usage: { en: 'Semantic & accessibility', es: 'Semántica y accesibilidad' },
    summary: { en: 'Accessible page structure, semantic landmarks, and SEO optimization.', es: 'Estructura semántica, accesibilidad web (WCAG) y optimización SEO.' },
    description: { en: 'Writing clean, semantic HTML ensures that screen readers, search engine crawlers, and modern browsers parse every page accurately without unnecessary bloat.', es: 'El uso de HTML semántico y limpio garantiza accesibilidad para lectores de pantalla, indexación óptima en buscadores y compatibilidad universal.' },
  },
  {
    id: 'css', name: { en: 'CSS / Tailwind', es: 'CSS / Tailwind' }, shortName: { en: 'CSS + Tailwind', es: 'CSS + Tailwind' }, group: 'languages', icon: 'css-tailwind', related: ['html', 'javascript', 'responsive'],
    usage: { en: 'Modern & fluid', es: 'Moderno y fluido' },
    summary: { en: 'Tailwind CSS, fluid clamp() typography, CSS Grid, and custom animations.', es: 'Tailwind CSS, tipografía fluida clamp(), CSS Grid y animaciones personalizadas.' },
    description: { en: 'Specialized in crafting custom layouts with Tailwind CSS, leveraging modern CSS features like container queries, fluid clamp math, and dark mode theming.', es: 'Especialista en interfaces modernas con Tailwind CSS, aprovechando tipografía fluida, variables CSS nativas y diseño adaptable para modo oscuro.' },
  },
  {
    id: 'javascript', name: { en: 'JavaScript', es: 'JavaScript' }, group: 'languages', icon: 'javascript', related: ['html', 'css', 'typescript', 'react'],
    usage: { en: 'Modern ESNext', es: 'ESNext moderno' },
    summary: { en: 'Interactive client logic, async APIs, and modular modern ES code.', es: 'Lógica interactiva del cliente, APIs asíncronas y código ES moderno y modular.' },
    description: { en: 'Proficient in modern ES6+ standards, event-driven programming, DOM manipulation, and asynchronous REST fetch workflows.', es: 'Dominio de estándares modernos ES6+, programación orientada a eventos, manipulación del DOM y consumo eficiente de APIs.' },
  },
  {
    id: 'typescript', name: { en: 'TypeScript', es: 'TypeScript' }, group: 'languages', icon: 'typescript', related: ['javascript', 'react'],
    usage: { en: 'Type-safe architecture', es: 'Arquitectura con tipos seguros' },
    summary: { en: 'Strict type safety, self-documenting code, and clean refactoring.', es: 'Tipado estricto, interfaces claras y código seguro para mantenimiento.' },
    description: { en: 'Using TypeScript prevents runtime regressions, provides rich autocomplete, and guarantees reliable contracts between components and data sources.', es: 'El tipado estricto evita errores en producción, acelera el desarrollo y asegura coherencia total en componentes y estructuras de datos.' },
  },
  {
    id: 'react', name: { en: 'React & Vite', es: 'React y Vite' }, shortName: { en: 'React + Vite', es: 'React + Vite' }, group: 'languages', icon: 'react-vite', related: ['javascript', 'typescript', 'performance'],
    usage: { en: 'Component architecture', es: 'Arquitectura de componentes' },
    summary: { en: 'Composable UI components, hooks, high-speed HMR, and lean bundling.', es: 'Componentes reutilizables, hooks, compilación ultrarrápida y empaquetado optimizado.' },
    description: { en: 'Building modular component systems with React and Vite. Focused on minimal re-renders, fast initial load times, and intuitive UI state.', es: 'Construcción de interfaces modulares con React y Vite, optimizando los ciclos de renderizado y tiempos de carga instantáneos.' },
  },
  {
    id: 'git', name: { en: 'Git', es: 'Git' }, group: 'tools', icon: 'git', related: ['github'],
    usage: { en: 'Version control', es: 'Control de versiones' },
    summary: { en: 'Clean commit history, branch management, and safe rollbacks.', es: 'Historial de cambios claro, gestión de ramas y respaldos seguros.' },
    description: { en: 'Carefully structured commits and organized branches ensure every project milestone is tracked, tested, and safely deployable.', es: 'Commits organizados y ramas de trabajo estructuradas que garantizan control total sobre cada avance y despliegue del proyecto.' },
  },
  {
    id: 'github', name: { en: 'GitHub', es: 'GitHub' }, group: 'tools', icon: 'github', related: ['git'],
    usage: { en: 'CI/CD & collaboration', es: 'CI/CD y colaboración' },
    summary: { en: 'Repository hosting, automated actions, and production deployment.', es: 'Alojamiento de código, automatizaciones y despliegues a producción.' },
    description: { en: 'Automated continuous deployment via Netlify and GitHub Pages, paired with code reviews and issue tracking.', es: 'Integración continua con plataformas como Netlify y GitHub Pages para publicar actualizaciones automáticamente sin caídas.' },
  },
  {
    id: 'responsive', name: { en: 'Responsive Design', es: 'Diseño adaptable' }, shortName: { en: 'Responsive', es: 'Adaptable' }, group: 'craft', icon: 'responsive', related: ['html', 'css', 'performance'],
    usage: { en: 'Mobile first', es: 'Móvil primero' },
    summary: { en: 'Pixel-perfect adaptation across phones, tablets, and desktop displays.', es: 'Adaptación milimétrica en teléfonos, tabletas y pantallas de escritorio.' },
    description: { en: 'Every interface is built mobile-first, ensuring high usability, touch-friendly targets, and seamless readability regardless of screen dimensions.', es: 'Diseño concebido primero para pantallas móviles, garantizando botones cómodos para el tacto y textos legibles en cualquier dispositivo.' },
  },
  {
    id: 'restoration', name: { en: 'Website Restoration', es: 'Restauración de sitios' }, shortName: { en: 'Restore', es: 'Restaurar' }, group: 'craft', icon: 'restoration', related: ['html', 'css', 'responsive'],
    usage: { en: 'Rebuilding & modernizing', es: 'Reconstrucción y modernización' },
    summary: { en: 'Reviving legacy or broken sites while preserving existing SEO value.', es: 'Modernización de sitios obsoletos o rotos conservando su posicionamiento.' },
    description: { en: 'Rescuing outdated websites: replacing unmaintained libraries, fixing mobile display issues, and bringing Lighthouse scores to 95+.', es: 'Rehabilitación de sitios antiguos: eliminación de dependencias pesadas, corrección de errores en móviles y optimización a más de 95 puntos en Lighthouse.' },
  },
  {
    id: 'performance', name: { en: 'Core Web Vitals', es: 'Core Web Vitals' }, shortName: { en: 'Web Vitals', es: 'Web Vitals' }, group: 'craft', icon: 'performance', related: ['react', 'responsive'],
    usage: { en: 'Performance & SEO', es: 'Rendimiento y SEO' },
    summary: { en: 'Sub-second load times, image compression, and zero layout shifts (CLS).', es: 'Cargas en menos de un segundo, compresión de imágenes y estabilidad visual.' },
    description: { en: 'Speed directly impacts conversions. Every asset is optimized, SVGs are minified, and layout shifts are eliminated for smooth 60fps scrolling.', es: 'La velocidad influye directamente en las ventas. Optimizo recursos, comprimo gráficos y elimino saltos de página para una experiencia a 60fps.' },
  },
];
