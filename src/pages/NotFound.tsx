import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { lang } = useLanguage();
  const title = lang === 'es' ? 'Página no encontrada' : 'Page not found';
  const description = lang === 'es'
    ? 'La dirección no corresponde a una página de este portafolio.'
    : 'That address does not match a page in this portfolio.';
  const home = lang === 'es' ? 'Volver al inicio' : 'Return to home';

  return (
    <section className="site-container site-page not-found-page" aria-labelledby="not-found-title">
      <p className="not-found-code" aria-hidden="true">404</p>
      <h1 id="not-found-title">{title}</h1>
      <p className="not-found-description">{description}</p>
      <a href="/" className="btn-primary">{home}<ArrowUpRight size={17} aria-hidden="true" /></a>
    </section>
  );
};
