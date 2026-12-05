import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content, getWhatsAppUrl } from '../content';

const WhatsAppMark: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.09.55 4.13 1.6 5.93L.12 24l6.36-1.67a11.88 11.88 0 0 0 5.62 1.43h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.47-8.4ZM12.1 21.74a9.85 9.85 0 0 1-5.02-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.84 9.84 0 0 1-1.51-5.22c0-5.46 4.45-9.9 9.91-9.9a9.84 9.84 0 0 1 7.01 2.9 9.84 9.84 0 0 1 2.9 7c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51l-.57-.01c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.5 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const GithubMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
  </svg>
);

const LinkedInMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.98V9.4h2.95v9.5ZM6.46 8.1a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02 3.42ZM19 18.9h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.78V9.4h2.83v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.55 1.97 3.55 4.54v5.2Z" />
  </svg>
);

export const ContactPage: React.FC = () => {
  const { lang } = useLanguage();
  const contactT = content.texts[lang].contact;
  const whatsappUrl = getWhatsAppUrl();
  const linkedInUrl = 'https://www.linkedin.com/in/angel-chacon-5a6667449/';
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (content.formAction) {
      setStatus('submitting');
      setErrorMessage('');
      try {
        const response = await fetch(content.formAction, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        });
        if (!response.ok) throw new Error(contactT.form.errorMessage);
        setStatus('success');
        form.reset();
      } catch (error) {
        setStatus('error');
        setErrorMessage(error instanceof Error ? error.message : contactT.form.errorMessage);
      }
      return;
    }

    const contactMessage = [
      `${contactT.form.nameLabel}: ${name}`,
      `${contactT.form.emailLabel}: ${email}`,
      `${contactT.form.messageLabel}: ${message}`,
    ].join('\n');

    if (whatsappUrl) {
      const destination = new URL(whatsappUrl);
      destination.searchParams.set('text', contactMessage);
      window.location.assign(destination.toString());
      return;
    }

    if (content.email) {
      window.location.assign(`mailto:${content.email}?subject=${encodeURIComponent(contactT.heading)}&body=${encodeURIComponent(contactMessage)}`);
      return;
    }

    setStatus('error');
    setErrorMessage(contactT.form.errorMessage);
  };

  return (
    <section className="site-container site-page contact-page" aria-labelledby="contact-heading">
      <header className="contact-page-intro">
        <h1 id="contact-heading">{contactT.heading}</h1>
        <p>{contactT.subheading}</p>
        <div className="contact-social-links">
          {whatsappUrl && (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary contact-social contact-social-whatsapp">
              <WhatsAppMark />{contactT.whatsappButton}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          {content.github && (
            <a href={content.github} target="_blank" rel="noopener noreferrer" className="btn-outline contact-social">
              <GithubMark />{contactT.githubButton}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="btn-outline contact-social contact-social-linkedin">
            <LinkedInMark />LinkedIn<ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {content.email && <a href={`mailto:${content.email}`} className="contact-email-link">{content.email}</a>}
        </div>
      </header>

      {status === 'success' ? (
        <div className="contact-form-success" role="status">
          <h2>{contactT.form.successTitle}</h2>
          <p>{contactT.form.successMessage}</p>
          <button type="button" className="btn-outline" onClick={() => setStatus('idle')}>{contactT.form.sendAnother}</button>
        </div>
      ) : (
        <form className="contact-message-form" onSubmit={handleSubmit}>
          <h2>{lang === 'es' ? 'Cuéntame sobre tu proyecto' : 'Tell me about your project'}</h2>
          <label htmlFor="contact-name">{contactT.form.nameLabel}</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder={contactT.form.namePlaceholder} />

          <label htmlFor="contact-email">{contactT.form.emailLabel}</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder={contactT.form.emailPlaceholder} />

          <label htmlFor="contact-message">{contactT.form.messageLabel}</label>
          <textarea id="contact-message" name="message" rows={5} required placeholder={contactT.form.messagePlaceholder} />

          {whatsappUrl && !content.formAction && <p className="contact-form-note">{lang === 'es' ? 'Se abrirá WhatsApp con tu mensaje listo para enviar.' : 'WhatsApp will open with your message ready to send.'}</p>}
          {status === 'error' && <p className="contact-form-error" role="alert"><strong>{contactT.form.errorTitle}</strong> — {errorMessage || contactT.form.errorMessage}</p>}
          <button type="submit" className="btn-primary contact-submit" disabled={status === 'submitting'}>
            {status === 'submitting'
              ? contactT.form.submitting
              : !content.formAction && whatsappUrl
                ? (lang === 'es' ? 'Continuar en WhatsApp' : 'Continue in WhatsApp')
                : contactT.form.submitButton}
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </form>
      )}
    </section>
  );
};
