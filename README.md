# Portafolio de Angel Chacón

Portafolio bilingüe de **Angel Chacón, desarrollador full stack en Guatemala**. Presenta proyectos, servicios y formas de contacto en español e inglés.

## Tecnologías

React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide React y Simple Icons.

## Requisitos

- Node.js **22.12 o superior** (recomendado; cubre el requisito de Vite de Node 20.19+ o 22.12+ según sus [requisitos actuales](https://vite.dev/guide/)).
- npm, incluido con Node.js.

## Instalación y desarrollo

1. Clona el repositorio:

   ```bash
   git clone <URL-DEL-REPOSITORIO> angello-site
   ```

2. Entra en la carpeta e instala las dependencias:

   ```bash
   cd angello-site
   npm install
   ```

3. Inicia el servidor de desarrollo y abre la URL que indique la terminal (por defecto, `http://localhost:5173`):

   ```bash
   npm run dev
   ```

## Scripts

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia Vite para desarrollo local. |
| `npm run build` | Comprueba TypeScript y genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la versión generada en `dist/`. Ejecuta primero `npm run build`. |

## Estructura

- `src/components/`: componentes compartidos de interfaz.
- `src/pages/`: páginas del sitio.
- `src/entries/`: entradas HTML y React para las rutas públicas.
- `src/content.ts`: textos ES/EN y contenido general.
- `src/content/projects.ts`: catálogo bilingüe de proyectos y datos de sus rutas.
- `src/content/certificates.ts`: catálogo bilingüe de certificados.
- `src/pages/SkillsPage.tsx` y `src/pages/CertificatesPage.tsx`: páginas propias de habilidades y certificados.
- `src/assets/`: imágenes y otros recursos del sitio.
- `public/`: archivos estáticos públicos, como el favicon.
- `dist/`: salida generada por el build; no se edita a mano.

Las rutas públicas incluyen `/`, `/about/`, `/portfolio/`, `/skills/`, `/certificates/` y `/contact/`. Vite también genera una ruta propia para cada ficha `/portfolio/<slug>/`.

## Cambiar textos ES/EN

Edita `src/content.ts`. Los textos se organizan por idioma (`en` y `es`); por ejemplo:

```ts
texts: {
  en: { about: { heading: 'About' } },
  es: { about: { heading: 'Sobre mí' } },
  // ...resto del contenido
}
```

Los nombres y descripciones de proyectos se editan en `src/content/projects.ts`.

## Agregar una habilidad

Añade la habilidad a `skills` en `src/content/skills.ts`. Cada elemento contiene un `id` único, nombre, categoría (`languages`, `tools` o `craft`), icono, resumen, descripción y los `id` de sus nodos relacionados. `shortName` permite usar una etiqueta corta en el nodo y es opcional. `usage` también es opcional: omítelo cuando no haya un nivel definido.

Para agregar un logo de Simple Icons, importa solo el icono necesario desde `simple-icons` en `src/components/Skills.tsx` y añádelo a `brandIcons` con el identificador usado por el campo `icon`:

```tsx
import { siAstro } from 'simple-icons';

// En brandIcons:
astro: [siAstro],
```

Después usa `icon: 'astro'` en el dato de la habilidad. Los iconos se empaquetan localmente; no se solicitan a un CDN en tiempo de ejecución. Para una habilidad sin logo de marca, añade su valor al tipo `SkillIcon` y el icono de Lucide correspondiente al mapa `lucideIcons` en `Skills.tsx`. Incluye en `related` los `id` existentes que tengan una relación directa y actualiza también sus listas para que las conexiones se vean en ambos sentidos.

## Cambiar la imagen de la pieza de cierre

La zona interactiva al final de Inicio genera el monograma `AC` automáticamente. Cuando tengas una foto, guárdala en `src/assets/foto.jpg` (puede ser un retrato o una foto de tus manos), impórtala en `src/pages/Home.tsx` y pásala al componente:

```tsx
import { ClosingPiece } from '../components/ClosingPiece';
import portrait from '../assets/foto.jpg';

<ClosingPiece
  imageSrc={portrait}
  label={home.closingPiece.label}
  owner={home.closingPiece.owner}
  location={home.closingPiece.location}
/>
```

La imagen se convierte en caracteres en el canvas; el texto de cabecera y la descripción accesible se editan por idioma en `src/content.ts`.

## Agregar un proyecto

Añade un objeto a `projects` en `src/content/projects.ts`. Los destacados se ordenan automáticamente y se muestran hasta tres. Los demás aparecen en el archivo con filtros por categoría. Los textos tienen versiones `en` y `es`; `category`, `role`, `year`, `image`, `imageAlt`, `url` y `repo` son opcionales. Usa una imagen importada desde `src/assets/` para que Vite la incluya en el build.

```ts
{
  slug: 'mi-proyecto', // crea /portfolio/mi-proyecto/
  name: { en: 'My project', es: 'Mi proyecto' },
  shortDescription: { en: 'Short summary.', es: 'Resumen breve.' },
  longDescription: { en: 'More detail.', es: 'Más detalles.' }, // opcional
  technologies: ['React', 'TypeScript'],
  featured: false,
  category: 'personal', // personal, client o learning
  role: { en: 'Frontend development', es: 'Desarrollo frontend' }, // opcional
  year: 2026, // opcional
  image: myProjectScreenshot, // opcional; importar desde src/assets/
  imageAlt: { en: 'Project dashboard', es: 'Panel del proyecto' }, // opcional
  url: 'https://example.com', // opcional; muestra “Ver sitio”
  repo: 'https://github.com/example/repo', // opcional; muestra “Ver repositorio”
}
```

Para añadir una captura, impórtala al inicio de `projects.ts`, por ejemplo `import myProjectScreenshot from '../assets/projects/mi-proyecto.webp';`, y asígnala a `image`. Sin captura, el destacado muestra un marco con el nombre y “Captura próximamente”. El archivo `projects.ts` incluye un ejemplo comentado. Las secciones, enlaces y fichas se generan desde el catálogo.

## Publicar

Ejecuta `npm run build` y publica el contenido de `dist/` en tu proveedor de hosting. Para revisar el resultado localmente, ejecuta `npm run preview`.

### Habilitar el formulario de contacto

El formulario usa [Web3Forms](https://web3forms.com/) y solo se habilita cuando existe la variable pública `VITE_WEB3FORMS_KEY`.

- En local, crea `.env.local` en la raíz del proyecto con `VITE_WEB3FORMS_KEY=tu_access_key`. Reinicia Vite después de cambiarla.
- En Vercel, abre **Settings → Environment Variables**, agrega `VITE_WEB3FORMS_KEY` con tu access key y vuelve a desplegar el sitio.
- No subas `.env.local` al repositorio. Ya está cubierto por las reglas actuales de `.gitignore`.

El access key de Web3Forms determina el correo de destino desde su panel. El portafolio manda el nombre, el correo de respuesta y el mensaje a su API; no hace falta poner la dirección de destino en el formulario.
