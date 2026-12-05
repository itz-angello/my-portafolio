import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { certificates } from '../content/certificates';
import { useLanguage } from '../context/LanguageContext';

export const CertificatesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const filteredCertificates = certificates;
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

  return (
    <section className="site-container site-page certificate-page" aria-label={lang === 'es' ? 'Diplomas y certificados' : 'Diplomas and certificates'}>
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
                  '--certificate-angle': `${signedOffset * 20}deg`,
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
              </a>
            );
          })}
        </div>
        <button
          type="button"
          className="certificate-side-arrow is-previous"
          onClick={() => moveSelection(-1)}
          aria-label={previousLabel}
          disabled={filteredCertificates.length < 2}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="certificate-side-arrow is-next"
          onClick={() => moveSelection(1)}
          aria-label={nextLabel}
          disabled={filteredCertificates.length < 2}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
