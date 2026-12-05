import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { certificates, type Certificate } from '../content/certificates';
import { useLanguage } from '../context/LanguageContext';

type CertificateFilter = 'all' | Certificate['category'] | 'badge';

export const CertificatesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CertificateFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const filteredCertificates = certificates.filter((certificate) => activeFilter === 'all' || certificate.category === activeFilter);
  const currentCertificate = filteredCertificates[activeIndex];
  const filterLabels: Record<CertificateFilter, string> = lang === 'es'
    ? { all: 'Todos', diploma: 'Diplomas', certificate: 'Certificados', badge: 'Badges' }
    : { all: 'All', diploma: 'Diplomas', certificate: 'Certificates', badge: 'Badges' };
  const instruction = lang === 'es' ? 'Rueda para recorrer · Clic para abrir' : 'Scroll to browse · Click to open';
  const previousLabel = lang === 'es' ? 'Reconocimiento anterior' : 'Previous recognition';
  const nextLabel = lang === 'es' ? 'Siguiente reconocimiento' : 'Next recognition';
  const openLabel = lang === 'es' ? 'Abrir documento' : 'Open document';

  const moveSelection = (direction: number) => {
    setActiveIndex((index) => (index + direction + filteredCertificates.length) % filteredCertificates.length);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || filteredCertificates.length < 2) return;

    let accumulatedDelta = 0;
    let lastMoveAt = 0;
    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      event.preventDefault();
      accumulatedDelta += event.deltaY;
      const now = Date.now();
      if (Math.abs(accumulatedDelta) < 55 || now - lastMoveAt < 380) return;
      moveSelection(accumulatedDelta > 0 ? 1 : -1);
      accumulatedDelta = 0;
      lastMoveAt = now;
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [filteredCertificates.length]);

  const filterOptions: CertificateFilter[] = ['all', 'diploma', 'certificate', 'badge'];

  return (
    <section className="site-container site-page certificate-page" aria-labelledby="certificates-heading">
      <header className="certificate-page-header">
        <div>
          <h1 id="certificates-heading" className="font-heading text-4xl font-bold text-[var(--color-text)] sm:text-6xl">{lang === 'es' ? 'Reconocimientos' : 'Recognitions'}</h1>
          <p className="certificate-instructions">{instruction}</p>
        </div>
        <span className="certificate-position" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} <span>/</span> {String(filteredCertificates.length).padStart(2, '0')}
        </span>
      </header>

      <div className="certificate-filters" role="group" aria-label={lang === 'es' ? 'Filtrar reconocimientos' : 'Filter recognitions'}>
        {filterOptions.map((filter) => {
          const count = filter === 'all' ? certificates.length : filter === 'badge' ? 0 : certificates.filter((certificate) => certificate.category === filter).length;
          return (
            <button
              type="button"
              key={filter}
              className={`certificate-filter${activeFilter === filter ? ' is-active' : ''}`}
              aria-pressed={activeFilter === filter}
              disabled={filter === 'badge'}
              onClick={() => { setActiveFilter(filter); setActiveIndex(0); }}
            >
              {filterLabels[filter]} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <div
        ref={stageRef}
        className="certificate-orbit-stage"
        role="region"
        aria-label={lang === 'es' ? 'Galería de certificados en espiral' : 'Spiral certificate gallery'}
      >
        <div
          className="certificate-orbit-track"
        >
          {filteredCertificates.map((certificate, index) => {
            const offset = (index - activeIndex + filteredCertificates.length) % filteredCertificates.length;
            const signedOffset = offset > filteredCertificates.length / 2 ? offset - filteredCertificates.length : offset;
            const distance = Math.abs(signedOffset);
            const cardClass = distance === 0 ? 'is-active' : distance === 1 ? 'is-near' : 'is-far';
            const fileUrl = certificate.documentUrl ?? certificate.image ?? '#';
            return (
              <a
                key={certificate.id}
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`certificate-orbit-card ${cardClass}`}
                style={{
                  '--certificate-angle': `${signedOffset * 16}deg`,
                  '--certificate-lift': `${Math.abs(signedOffset) * 2}px`,
                } as React.CSSProperties}
                aria-label={`${openLabel}: ${certificate.title[lang]}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title[lang]} — ${lang === 'es' ? 'reconocimiento' : 'recognition'}`}
                  loading="eager"
                  decoding="async"
                />
                <span className="certificate-card-caption">
                  <small>{certificate.date[lang]} · {filterLabels[certificate.category]}</small>
                  <strong>{certificate.title[lang]}</strong>
                </span>
                {certificate.category === 'diploma' && <span className="certificate-file-type">PDF</span>}
              </a>
            );
          })}
        </div>
        <span className="certificate-orbit-glow" aria-hidden="true" />
      </div>

      <footer className="certificate-selection">
        <div className="certificate-selection-copy" aria-live="polite">
          <p className="certificate-selection-kind">{currentCertificate && filterLabels[currentCertificate.category]}</p>
          <h2>{currentCertificate?.title[lang]}</h2>
          {currentCertificate?.institution && <p className="certificate-selection-institution">{currentCertificate.institution[lang]}</p>}
          <p className="certificate-selection-date">{currentCertificate?.date[lang]}</p>
        </div>
        <div className="certificate-selection-actions">
          <a className="certificate-open-link" href={currentCertificate?.documentUrl ?? currentCertificate?.image} target="_blank" rel="noopener noreferrer">
            {openLabel}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <div className="certificate-arrows">
            <button type="button" onClick={() => moveSelection(-1)} aria-label={previousLabel} disabled={filteredCertificates.length < 2}><ChevronLeft size={19} aria-hidden="true" /></button>
            <button type="button" onClick={() => moveSelection(1)} aria-label={nextLabel} disabled={filteredCertificates.length < 2}><ChevronRight size={19} aria-hidden="true" /></button>
          </div>
        </div>
      </footer>
    </section>
  );
};
