import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { certificates, type Certificate } from '../content/certificates';
import { useLanguage } from '../context/LanguageContext';

export const CertificatesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filteredCertificates = certificates;
  const previousLabel = lang === 'es' ? 'Reconocimiento anterior' : 'Previous recognition';
  const nextLabel = lang === 'es' ? 'Siguiente reconocimiento' : 'Next recognition';
  const openLabel = lang === 'es' ? 'Abrir documento' : 'Open document';
  const closeLabel = lang === 'es' ? 'Cerrar' : 'Close';
  const activeCertificate = filteredCertificates[activeIndex];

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedCertificate && dialog && !dialog.open) dialog.showModal();
  }, [selectedCertificate]);

  const closeDialog = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelectedCertificate(null);
  };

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
            return (
              <button
                key={certificate.id}
                type="button"
                className={`certificate-orbit-card ${cardClass}`}
                style={{
                  '--certificate-angle': `${signedOffset * 20}deg`,
                  '--certificate-lift': `${Math.abs(signedOffset) * 2}px`,
                } as React.CSSProperties}
                aria-label={`${openLabel}: ${certificate.title[lang]}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => { setActiveIndex(index); setSelectedCertificate(certificate); }}
              >
                <img
                  src={certificate.highResolutionImage ?? certificate.image}
                  alt={`${certificate.title[lang]} — ${lang === 'es' ? 'reconocimiento' : 'recognition'}`}
                  loading="eager"
                  decoding="async"
                />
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
        <article className="certificate-active-info" aria-live="polite">
          <div>
            <p className="certificate-dialog-institution">{activeCertificate.institution?.[lang]}</p>
            <h1>{activeCertificate.title[lang]}</h1>
            <p className="certificate-active-date">{activeCertificate.date[lang]}</p>
            <p className="certificate-active-summary">{activeCertificate.summary[lang]}</p>
            {activeCertificate.credentialId && (
              <p className="certificate-active-id">{lang === 'es' ? 'Identificación' : 'Credential ID'}: {activeCertificate.credentialId}</p>
            )}
          </div>
          <button type="button" className="certificate-active-open" onClick={() => setSelectedCertificate(activeCertificate)}>
            {lang === 'es' ? 'Ver diploma ampliado' : 'View full diploma'}
          </button>
        </article>
      )}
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
              <img
                className="certificate-dialog-image"
                src={selectedCertificate.highResolutionImage ?? selectedCertificate.image}
                alt={`${selectedCertificate.title[lang]} — ${lang === 'es' ? 'diploma completo' : 'full certificate'}`}
              />
            </div>
            <div className="certificate-dialog-info">
              <p className="certificate-dialog-institution">{selectedCertificate.institution?.[lang]}</p>
              <h2 id="certificate-dialog-title">{selectedCertificate.title[lang]}</h2>
              <p className="certificate-dialog-date">{selectedCertificate.date[lang]}</p>
              <p className="certificate-dialog-summary">{selectedCertificate.summary[lang]}</p>
              {selectedCertificate.credentialId && (
                <p className="certificate-dialog-id">{lang === 'es' ? 'Identificación' : 'Credential ID'}: {selectedCertificate.credentialId}</p>
              )}
              {selectedCertificate.documentUrl?.endsWith('.pdf') && (
                <a className="certificate-dialog-pdf" href={selectedCertificate.documentUrl} target="_blank" rel="noopener noreferrer">
                  {lang === 'es' ? 'Abrir PDF original' : 'Open original PDF'}
                </a>
              )}
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
};
