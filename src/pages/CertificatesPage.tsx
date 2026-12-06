import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { certificates, type Certificate } from '../content/certificates';
import { useLanguage } from '../context/LanguageContext';

const codeRainStreams = [
  { left: '7%', delay: '-7s', duration: '27s', code: "const learning = true;\nif (learning) {\n  keepBuilding();\n}\n// verified: 2026" },
  { left: '30%', delay: '-18s', duration: '31s', code: "function earn(skill) {\n  return practice(skill);\n}\nconst progress = 'ongoing';" },
  { left: '70%', delay: '-12s', duration: '29s', code: "const credentials = [\n  'HTML', 'CSS', 'AI'\n];\ncredentials.forEach(learn);" },
  { left: '92%', delay: '-22s', duration: '33s', code: "while (curious) {\n  study();\n  create();\n}\n// next: more" },
];

export const CertificatesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);
  const lastWheelAtRef = useRef(0);
  const filteredCertificates = certificates;
  const previousLabel = lang === 'es' ? 'Reconocimiento anterior' : 'Previous recognition';
  const nextLabel = lang === 'es' ? 'Siguiente reconocimiento' : 'Next recognition';
  const openLabel = lang === 'es' ? 'Ver detalles' : 'View details';
  const closeLabel = lang === 'es' ? 'Cerrar' : 'Close';
  const activeCertificate = filteredCertificates[activeIndex];

  const moveSelection = (direction: number) => {
    setActiveIndex((index) => (index + direction + filteredCertificates.length) % filteredCertificates.length);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || filteredCertificates.length < 2) return;

    const handleWheel = (event: WheelEvent) => {
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) >= 4;
      const delta = horizontal ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 18) return;

      const direction = delta > 0 ? 1 : -1;
      const now = performance.now();
      if (now - lastWheelAtRef.current < 250) return;
      lastWheelAtRef.current = now;

      const atBoundary = direction > 0
        ? activeIndex === filteredCertificates.length - 1
        : activeIndex === 0;
      if (atBoundary) {
        setActiveIndex(direction > 0 ? 0 : filteredCertificates.length - 1);
        return;
      }

      event.preventDefault();
      moveSelection(direction);
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [activeIndex, filteredCertificates.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedCertificate && dialog && !dialog.open) dialog.showModal();
  }, [selectedCertificate]);

  const closeDialog = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelectedCertificate(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (dialogRef.current?.open) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveSelection(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveSelection(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(filteredCertificates.length - 1);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('.certificate-side-arrow')) return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    suppressClickRef.current = true;
    moveSelection(deltaX < 0 ? 1 : -1);
    window.setTimeout(() => { suppressClickRef.current = false; }, 180);
  };

  return (
    <section className="site-container site-page certificate-page" aria-label={lang === 'es' ? 'Diplomas y certificados' : 'Diplomas and certificates'}>
      <div className="certificate-code-rain" aria-hidden="true">
        {codeRainStreams.map((stream, index) => (
          <pre
            key={index}
            className="certificate-code-rain-column"
            style={{
              '--code-left': stream.left,
              '--code-delay': stream.delay,
              '--code-duration': stream.duration,
            } as React.CSSProperties}
          >
            {stream.code}
          </pre>
        ))}
      </div>
      <div
        ref={stageRef}
        className="certificate-coverflow-stage"
        role="region"
        aria-label={lang === 'es' ? 'Galería de certificados' : 'Certificate gallery'}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { dragStartRef.current = null; }}
      >
        <div
          className="certificate-coverflow-track"
          role="listbox"
          tabIndex={0}
          aria-label={lang === 'es' ? 'Reconocimientos' : 'Recognitions'}
          aria-activedescendant={activeCertificate ? `certificate-card-${activeCertificate.id}` : undefined}
          onKeyDown={handleKeyDown}
        >
          {filteredCertificates.map((certificate, index) => {
            const offset = (index - activeIndex + filteredCertificates.length) % filteredCertificates.length;
            const signedOffset = offset > filteredCertificates.length / 2 ? offset - filteredCertificates.length : offset;
            const distance = Math.abs(signedOffset);
            const scale = distance === 0 ? 1 : Math.max(.56, .85 - (distance - 1) * .1);
            const opacity = distance === 0 ? 1 : Math.max(.1, .7 - (distance - 1) * .18);
            const imageUrl = certificate.highResolutionImage ?? certificate.image;
            const year = certificate.date[lang].match(/\b20\d{2}\b/)?.[0];
            const typeLabel = certificate.category === 'diploma'
              ? (lang === 'es' ? 'Badge' : 'Badge')
              : (lang === 'es' ? 'Certificado' : 'Certificate');
            return (
              <button
                key={certificate.id}
                id={`certificate-card-${certificate.id}`}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                className="certificate-coverflow-card"
                style={{
                  '--card-offset-index': signedOffset,
                  '--card-depth': `${-distance * 96}px`,
                  '--card-rotation': `${signedOffset === 0 ? 0 : signedOffset > 0 ? -35 : 35}deg`,
                  '--card-scale': scale,
                  '--card-opacity': opacity,
                  '--card-layer': 20 - distance,
                } as React.CSSProperties}
                aria-label={`${openLabel}: ${certificate.title[lang]}`}
                onClick={() => {
                  if (suppressClickRef.current) return;
                  setActiveIndex(index);
                  setSelectedCertificate(certificate);
                }}
              >
                {imageUrl ? (
                  <>
                    {certificate.orientation === 'landscape' && (
                      <span className="certificate-coverflow-backdrop" aria-hidden="true" style={{ backgroundImage: `url("${imageUrl}")` }} />
                    )}
                    <img
                      className={`certificate-coverflow-image is-${certificate.orientation ?? 'portrait'}`}
                      src={imageUrl}
                      alt={`${certificate.title[lang]} — ${certificate.institution?.[lang] ?? ''}, ${certificate.date[lang]}`}
                      loading={distance < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </>
                ) : (
                  <span className="certificate-coverflow-placeholder">
                    <small>{certificate.institution?.[lang] ?? (lang === 'es' ? 'Reconocimiento' : 'Recognition')}</small>
                    <strong>{certificate.title[lang]}</strong>
                  </span>
                )}
                <span className="certificate-coverflow-caption">
                  <span className="certificate-coverflow-meta"><span>{year}</span><span>{typeLabel}</span></span>
                  <strong>{certificate.title[lang]}</strong>
                </span>
              </button>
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
      {activeCertificate && (
        <div className="certificate-coverflow-details" aria-live="polite">
          <p>{activeCertificate.institution?.[lang] ?? (lang === 'es' ? 'Emisor no especificado' : 'Issuer not specified')} · {activeCertificate.date[lang]}</p>
        </div>
      )}
      <p className="certificate-coverflow-count" role="status" aria-live="polite" aria-label={lang === 'es' ? `Certificado ${activeIndex + 1} de ${filteredCertificates.length}` : `Certificate ${activeIndex + 1} of ${filteredCertificates.length}`}>
        {activeIndex + 1} / {filteredCertificates.length}
      </p>
      <dialog
        ref={dialogRef}
        className="certificate-dialog"
        aria-labelledby="certificate-dialog-title"
        onClose={() => setSelectedCertificate(null)}
        onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
      >
        {selectedCertificate && (
          <article className="certificate-dialog-content">
            <button type="button" className="certificate-dialog-close" onClick={closeDialog} aria-label={closeLabel}>
              <X size={20} aria-hidden="true" />
            </button>
            <div className="certificate-dialog-image-wrap">
              {(selectedCertificate.highResolutionImage ?? selectedCertificate.image) ? (
                <img
                  className="certificate-dialog-image"
                  src={selectedCertificate.highResolutionImage ?? selectedCertificate.image}
                  alt={`${selectedCertificate.title[lang]} — ${lang === 'es' ? 'diploma completo' : 'full certificate'}`}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              ) : (
                <p className="certificate-dialog-placeholder">{selectedCertificate.title[lang]}</p>
              )}
            </div>
            <div className="certificate-dialog-info">
              <p className="certificate-dialog-institution">{selectedCertificate.institution?.[lang] ?? (lang === 'es' ? 'Emisor no especificado' : 'Issuer not specified')}</p>
              <h2 id="certificate-dialog-title">{selectedCertificate.title[lang]}</h2>
              <p className="certificate-dialog-kind">
                {selectedCertificate.category === 'diploma'
                  ? (lang === 'es' ? 'Badge' : 'Badge')
                  : (lang === 'es' ? 'Certificado' : 'Certificate')}
              </p>
              <p className="certificate-dialog-date">{selectedCertificate.date[lang]}</p>
              <p className="certificate-dialog-summary">{selectedCertificate.summary[lang]}</p>
              {selectedCertificate.credentialId && (
                <p className="certificate-dialog-id">{lang === 'es' ? 'Identificación' : 'Credential ID'}: {selectedCertificate.credentialId}</p>
              )}
              {selectedCertificate.documentUrl && (
                <a
                  className="certificate-dialog-pdf"
                  href={selectedCertificate.documentUrl.endsWith('.pdf')
                    ? selectedCertificate.documentUrl
                    : selectedCertificate.highResolutionImage ?? selectedCertificate.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {selectedCertificate.documentUrl.endsWith('.pdf')
                    ? (lang === 'es' ? 'Abrir diploma PDF' : 'Open diploma PDF')
                    : (lang === 'es' ? 'Abrir imagen HD' : 'Open HD image')}
                </a>
              )}
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
};
