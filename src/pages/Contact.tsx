import React, { useRef, useState } from 'react';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';
import { siGithub, siGmail } from 'simple-icons';
import { useLanguage } from '../context/LanguageContext';
import { content, getWhatsAppUrl } from '../content';

const BrandIcon: React.FC<{ path: string; label: string }> = ({ path, label }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" role="img" aria-label={label}>
    <path fill="currentColor" d={path} />
  </svg>
);

const LinkedInMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.98V9.4h2.95v9.5ZM6.46 8.1a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02 3.42ZM19 18.9h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.78V9.4h2.83v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.55 1.97 3.55 4.54v5.2Z" />
  </svg>
);

type FieldErrors = { name?: string; email?: string; message?: string };
const COOLDOWN_KEY = 'portfolio-contact-last-submit';

export const ContactPage: React.FC = () => {
  const { lang } = useLanguage();
  const contactT = content.texts[lang].contact;
  const formT = contactT.form;
  const whatsappUrl = getWhatsAppUrl();
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
  const loadedAt = useRef(Date.now());
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const honeypot = String(data.get('botcheck') ?? '').trim();
    if (honeypot) {
      form.reset();
      setFieldErrors({});
      setStatus('success');
      return;
    }

    const name = String(data.get('name') ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
    const email = String(data.get('email') ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim();
    const message = String(data.get('message') ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
    const errors: FieldErrors = {};
    if (!name) errors.name = formT.fieldNameError;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = formT.fieldEmailError;
    if (message.length < 10 || message.length > 2000) errors.message = formT.fieldMessageError;
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setStatus('idle');
      return;
    }
    if (Date.now() - loadedAt.current < 3000) {
      setStatus('error');
      setErrorMessage(formT.tooFast);
      return;
    }

    let previousSubmission = 0;
    try {
      previousSubmission = Number(window.localStorage.getItem(COOLDOWN_KEY) || 0);
    } catch {
      // Private browsing can disable storage; delivery can still continue.
    }
    if (previousSubmission && Date.now() - previousSubmission < 60_000) {
      setStatus('error');
      setErrorMessage(formT.rateLimited);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    try {
      try { window.localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch { /* Storage is optional. */ }
      const subjectName = name.replace(/[\r\n]+/g, ' ').slice(0, 120);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: `Nuevo mensaje desde mi portafolio: ${subjectName}`,
          from_name: 'Portafolio Angel Chacón',
          botcheck: '',
        }),
      });
      const result = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(formT.errorMessage);
      setStatus('success');
      form.reset();
      setFieldErrors({});
    } catch {
      setStatus('error');
      setErrorMessage(formT.errorMessage);
    }
  };

  const emailHref = `mailto:${content.email}?subject=${encodeURIComponent(contactT.heading)}`;

  return (
    <section className="site-container site-page contact-page" aria-labelledby="contact-heading">
      <header className="contact-page-intro">
        <h1 id="contact-heading">{contactT.heading}</h1>
        <p>{contactT.subheading}</p>
        <div className="contact-social-links">
          {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary contact-social contact-social-whatsapp">{contactT.whatsappButton}<ArrowUpRight size={16} aria-hidden="true" /></a>}
          {content.github && <a href={content.github} target="_blank" rel="noopener noreferrer" className="btn-outline contact-social"><BrandIcon path={siGithub.path} label="GitHub" />{contactT.githubButton}<ArrowUpRight size={16} aria-hidden="true" /></a>}
          {content.linkedin && <a href={content.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline contact-social contact-social-linkedin"><LinkedInMark />LinkedIn<ArrowUpRight size={16} aria-hidden="true" /></a>}
          {content.email && <a href={emailHref} className="btn-outline contact-social contact-social-email"><BrandIcon path={siGmail.path} label="Gmail" />{contactT.emailButton}<ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
      </header>

      {status === 'success' ? (
        <div className="contact-form-success" role="status">
          <h2>{formT.successTitle}</h2>
          <p>{formT.successStatus}</p>
          <button type="button" className="btn-outline" onClick={() => setStatus('idle')}>{formT.sendAnother}</button>
        </div>
      ) : (
        <form className="contact-message-form" onSubmit={handleSubmit} noValidate>
          <h2>{formT.projectHeading}</h2>
          {!accessKey && <p className="contact-form-config" role="status">{formT.missingKey}</p>}
          <fieldset disabled={!accessKey || status === 'submitting'} className="contact-fields">
            <label htmlFor="contact-name">{formT.nameLabel}</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" placeholder={formT.namePlaceholder} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined} />
            {fieldErrors.name && <span id="contact-name-error" className="contact-field-error">{fieldErrors.name}</span>}

            <label htmlFor="contact-email">{formT.emailLabel}</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder={formT.emailPlaceholder} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined} />
            {fieldErrors.email && <span id="contact-email-error" className="contact-field-error">{fieldErrors.email}</span>}

            <label htmlFor="contact-message">{formT.messageLabel}</label>
            <textarea id="contact-message" name="message" rows={5} maxLength={2000} placeholder={formT.messagePlaceholder} aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined} />
            {fieldErrors.message && <span id="contact-message-error" className="contact-field-error">{fieldErrors.message}</span>}

            <label className="contact-honeypot" aria-hidden="true">{formT.honeypotLabel}<input name="botcheck" type="text" tabIndex={-1} autoComplete="off" /></label>
            <p className="contact-form-note">{formT.emailArrives}</p>
            {status === 'error' && <div className="contact-form-error" role="alert"><strong>{formT.errorTitle}</strong><span>{errorMessage || formT.errorMessage}</span><div className="contact-error-links">{content.email && <a href={emailHref}>{formT.fallbackEmail}</a>}{whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{formT.fallbackWhatsapp}</a>}</div></div>}
            <button type="submit" className="btn-primary contact-submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? <><LoaderCircle size={17} className="contact-spinner" aria-hidden="true" />{formT.submitting}</> : <><BrandIcon path={siGmail.path} label="" />{formT.submitButton}</>}
            </button>
          </fieldset>
        </form>
      )}
    </section>
  );
};
