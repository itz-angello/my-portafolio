import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn } from 'lucide-react';
import { certificates, type Certificate } from '../content/certificates';
import { useLanguage } from '../context/LanguageContext';

const codeRainStreams = [
  { left: '7%', delay: '-7s', duration: '27s', code: "const learning = true;\nif (learning) {\n  keepBuilding();\n}\n// verified: 2026" },
  { left: '30%', delay: '-18s', duration: '31s', code: "function earn(skill) {\n  return practice(skill);\n}\nconst progress = 'ongoing';" },
  { left: '70%', delay: '-12s', duration: '29s', code: "const credentials = [\n  'HTML', 'CSS', 'AI'\n];\ncredentials.forEach(learn);" },
  { left: '92%', delay: '-22s', duration: '33s', code: "while (curious) {\n  study();\n  create();\n}\n// next: more" },
];

interface CertificateImageViewerProps {
  certificate: Certificate;
  lang: 'en' | 'es';
}

const CertificateImageViewer: React.FC<CertificateImageViewerProps> = ({ certificate, lang }) => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{ distance: number; zoom: number } | null>(null);
  const dragRef = useRef<{ id: number; x: number; y: number; panX: number; panY: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const thumbnail = certificate.thumbnail ?? certificate.image;

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === viewerRef.current);
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const updateZoom = (next: number) => {
    const bounded = Math.max(1, Math.min(3, Math.round(next * 10) / 10));
    setZoom(bounded);
    if (bounded === 1) setPan({ x: 0, y: 0 });
  };

  const cycleZoom = () => updateZoom(zoom >= 3 ? 1 : zoom + 1);

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    updateZoom(zoom + (event.deltaY < 0 ? 1 : -1));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size === 2) {
      const [first, second] = [...pointersRef.current.values()];
      pinchRef.current = {
        distance: Math.hypot(first.x - second.x, first.y - second.y),
        zoom,
      };
      dragRef.current = null;
    } else if (zoom > 1) {
      dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size >= 2 && pinchRef.current) {
      const [first, second] = [...pointersRef.current.values()];
      const distance = Math.hypot(first.x - second.x, first.y - second.y);
      updateZoom(pinchRef.current.zoom * (distance / Math.max(1, pinchRef.current.distance)));
      return;
    }
    if (dragRef.current?.id === event.pointerId) {
      setPan({
        x: dragRef.current.panX + event.clientX - dragRef.current.x,
        y: dragRef.current.panY + event.clientY - dragRef.current.y,
      });
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    pinchRef.current = null;
    dragRef.current = null;
  };

  const toggleFullscreen = async () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    try {
      if (document.fullscreenElement === viewer) await document.exitFullscreen();
      else await viewer.requestFullscreen();
    } catch {
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={viewerRef}
      className={`certificate-dialog-image-viewer${zoom > 1 ? ' is-zoomed' : ''}`}
      onWheel={handleWheel}
      onDoubleClick={cycleZoom}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      aria-label={lang === 'es' ? 'Visor de imagen del certificado' : 'Certificate image viewer'}
    >
      <div className="certificate-dialog-image-stage">
        {!loaded && thumbnail && <img className="certificate-dialog-thumbnail" src={thumbnail} alt="" aria-hidden="true" />}
        {!loaded && !failed && certificate.image && <div className="certificate-dialog-image-loading" aria-live="polite">{lang === 'es' ? 'Cargando imagen en alta resolución…' : 'Loading high resolution image…'}</div>}
        {failed ? (
          <p className="certificate-dialog-placeholder">{lang === 'es' ? 'No se pudo cargar esta imagen.' : 'This image could not be loaded.'}</p>
        ) : certificate.image ? (
          <img
            className={`certificate-dialog-image${loaded ? ' is-loaded' : ''}`}
            src={certificate.image}
            alt={`${certificate.title[lang]} — ${certificate.institution?.[lang] ?? ''}, ${certificate.date[lang]}`}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            draggable={false}
            style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
          />
        ) : (
          <p className="certificate-dialog-placeholder">{certificate.title[lang]}</p>
        )}
      </div>
      <div className="certificate-dialog-image-tools">
        <button type="button" onClick={cycleZoom} aria-label={lang === 'es' ? `Nivel de zoom ${zoom}x, cambiar zoom` : `Zoom level ${zoom}x, change zoom`}>
          <ZoomIn size={17} aria-hidden="true" /> {zoom}×
        </button>
        <button type="button" onClick={toggleFullscreen} aria-label={lang === 'es' ? (isFullscreen ? 'Salir de pantalla completa' : 'Ampliar a pantalla completa') : (isFullscreen ? 'Exit fullscreen' : 'View fullscreen')}>
          <Maximize2 size={17} aria-hidden="true" />
          <span>{lang === 'es' ? (isFullscreen ? 'Salir' : 'Pantalla completa') : (isFullscreen ? 'Exit' : 'Fullscreen')}</span>
        </button>
      </div>
    </div>
  );
};

export const CertificatesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const dragCapturedRef = useRef(false);
  const suppressClickRef = useRef(false);
  const lastWheelAtRef = useRef(0);
  const lastFocusedCardRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef(new Map<string, HTMLButtonElement>());
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const filteredCertificates = certificates;
  const previousLabel = lang === 'es' ? 'Reconocimiento anterior' : 'Previous recognition';
  const nextLabel = lang === 'es' ? 'Siguiente reconocimiento' : 'Next recognition';
  const openLabel = lang === 'es' ? 'Ver detalles' : 'View details';
  const closeLabel = lang === 'es' ? 'Cerrar' : 'Close';
  const activeCertificate = filteredCertificates[activeIndex];
  const isModalOpen = selectedCertificate !== null;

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
    if (!isModalOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isModalOpen]);

  useEffect(() => {
    if (!selectedCertificate) return;
    const selectedIndex = filteredCertificates.findIndex((certificate) => certificate.id === selectedCertificate.id);
    [-1, 1].forEach((direction) => {
      const neighborIndex = (selectedIndex + direction + filteredCertificates.length) % filteredCertificates.length;
      const neighborImage = filteredCertificates[neighborIndex]?.image;
      if (neighborImage && neighborImage !== selectedCertificate.image) {
        const preload = new Image();
        preload.decoding = 'async';
        preload.src = neighborImage;
      }
    });
  }, [selectedCertificate?.id, filteredCertificates]);

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
      setSelectedCertificate(null);
      setIsClosing(false);
    }, 200);
  };

  const handleDialogClose = () => {
    setSelectedCertificate(null);
    requestAnimationFrame(() => lastFocusedCardRef.current?.focus());
  };

  const moveModalSelection = (direction: number) => {
    const index = (activeIndex + direction + filteredCertificates.length) % filteredCertificates.length;
    setActiveIndex(index);
    setSelectedCertificate(filteredCertificates[index]);
  };

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (isClosing) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      moveModalSelection(event.key === 'ArrowRight' ? 1 : -1);
      return;
    }
    if (event.key !== 'Tab') return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusable = [...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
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
    dragCapturedRef.current = false;
    dragStartRef.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || start.pointerId !== event.pointerId || dragCapturedRef.current) return;
    if (Math.abs(event.clientX - start.x) > 10 && Math.abs(event.clientX - start.x) > Math.abs(event.clientY - start.y)) {
      event.currentTarget.setPointerCapture(event.pointerId);
      dragCapturedRef.current = true;
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    dragCapturedRef.current = false;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    suppressClickRef.current = true;
    moveSelection(deltaX < 0 ? 1 : -1);
    window.setTimeout(() => { suppressClickRef.current = false; }, 180);
  };

  const handleStageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current || (event.target as HTMLElement).closest('.certificate-coverflow-card')) return;
    const card = [...cardRefs.current.values()]
      .map((node) => {
        const rect = node.getBoundingClientRect();
        const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
        return { node, inside, distance: Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2)) };
      })
      .filter((entry) => entry.inside)
      .sort((a, b) => a.distance - b.distance)[0]?.node;
    const index = card ? filteredCertificates.findIndex((certificate) => certificate.id === card.dataset.certificateId) : -1;
    if (index < 0) return;
    if (index !== activeIndex) {
      setActiveIndex(index);
      return;
    }
    lastFocusedCardRef.current = card;
    setIsClosing(false);
    setSelectedCertificate(filteredCertificates[index]);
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
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { dragStartRef.current = null; dragCapturedRef.current = false; }}
        onClick={handleStageClick}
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
            const imageUrl = certificate.thumbnail ?? certificate.image;
            const year = certificate.date[lang].match(/\b20\d{2}\b/)?.[0];
            const typeLabel = certificate.category === 'diploma'
              ? (lang === 'es' ? 'Badge' : 'Badge')
              : (lang === 'es' ? 'Certificado' : 'Certificate');
            return (
              <button
                key={certificate.id}
                ref={(node) => {
                  if (node) cardRefs.current.set(certificate.id, node);
                  else cardRefs.current.delete(certificate.id);
                }}
                data-certificate-id={certificate.id}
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
                  if (index !== activeIndex) {
                    setActiveIndex(index);
                    return;
                  }
                  lastFocusedCardRef.current = cardRefs.current.get(certificate.id) ?? null;
                  setIsClosing(false);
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
      </div>
      {activeCertificate && (
        <div className="certificate-coverflow-details" aria-live="polite">
          <p>{activeCertificate.institution?.[lang] ?? (lang === 'es' ? 'Emisor no especificado' : 'Issuer not specified')} · {activeCertificate.date[lang]}</p>
        </div>
      )}
      <div className="certificate-coverflow-controls">
        <button type="button" className="certificate-side-arrow" onClick={() => moveSelection(-1)} aria-label={previousLabel}>
          <ChevronLeft size={18} aria-hidden="true" />
          <span>{lang === 'es' ? 'Anterior' : 'Previous'}</span>
        </button>
        <p className="certificate-coverflow-count" role="status" aria-live="polite" aria-label={lang === 'es' ? `Certificado ${activeIndex + 1} de ${filteredCertificates.length}` : `Certificate ${activeIndex + 1} of ${filteredCertificates.length}`}>
          {activeIndex + 1} / {filteredCertificates.length}
        </p>
        <button type="button" className="certificate-side-arrow" onClick={() => moveSelection(1)} aria-label={nextLabel}>
          <span>{lang === 'es' ? 'Siguiente' : 'Next'}</span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className={`certificate-dialog${isClosing ? ' is-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-dialog-title"
        onClose={handleDialogClose}
        onCancel={(event) => { event.preventDefault(); closeDialog(); }}
        onKeyDown={handleDialogKeyDown}
        onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
      >
        {selectedCertificate && (
          <article className="certificate-dialog-content">
            <button ref={closeButtonRef} type="button" className="certificate-dialog-close" onClick={closeDialog} aria-label={closeLabel}>
              <X size={20} aria-hidden="true" />
            </button>
            <div className="certificate-dialog-image-wrap">
              <CertificateImageViewer key={selectedCertificate.id} certificate={selectedCertificate} lang={lang} />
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
              {selectedCertificate.description && <p className="certificate-dialog-summary">{selectedCertificate.description[lang]}</p>}
              {!!selectedCertificate.skills?.length && (
                <div className="certificate-dialog-skills">
                  <h3>{lang === 'es' ? 'Habilidades' : 'Skills'}</h3>
                  <ul>{selectedCertificate.skills.map((skill) => <li key={skill.en}>{skill[lang]}</li>)}</ul>
                </div>
              )}
              {selectedCertificate.hours !== undefined && (
                <p className="certificate-dialog-id">{lang === 'es' ? 'Duración' : 'Duration'}: {selectedCertificate.hours} {lang === 'es' ? 'horas' : 'hours'}</p>
              )}
              {selectedCertificate.credentialId && (
                <p className="certificate-dialog-id">{lang === 'es' ? 'Identificación' : 'Credential ID'}: {selectedCertificate.credentialId}</p>
              )}
              {selectedCertificate.verifyUrl && (
                <a className="certificate-dialog-pdf" href={selectedCertificate.verifyUrl} target="_blank" rel="noopener noreferrer">
                  {lang === 'es' ? 'Verificar certificado' : 'Verify certificate'}
                </a>
              )}
              {selectedCertificate.image && (
                <a
                  className="certificate-dialog-pdf"
                  href={selectedCertificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {lang === 'es' ? 'Ver imagen original' : 'View original image'}
                </a>
              )}
              {selectedCertificate.image?.startsWith('/') && (
                <a className="certificate-dialog-download" href={selectedCertificate.image} download>
                  {lang === 'es' ? 'Descargar imagen' : 'Download image'}
                </a>
              )}
              {selectedCertificate.documentUrl?.endsWith('.pdf') && (
                <a className="certificate-dialog-pdf" href={selectedCertificate.documentUrl} target="_blank" rel="noopener noreferrer">
                  {lang === 'es' ? 'Abrir diploma PDF' : 'Open diploma PDF'}
                </a>
              )}
              <div className="certificate-dialog-navigation">
                <button type="button" onClick={() => moveModalSelection(-1)} aria-label={previousLabel}><ChevronLeft size={17} aria-hidden="true" />{lang === 'es' ? 'Anterior' : 'Previous'}</button>
                <button type="button" onClick={() => moveModalSelection(1)} aria-label={nextLabel}>{lang === 'es' ? 'Siguiente' : 'Next'}<ChevronRight size={17} aria-hidden="true" /></button>
              </div>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
};
