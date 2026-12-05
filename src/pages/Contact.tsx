import React, { useState } from 'react';
import { ArrowUpRight, Code2, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content, getWhatsAppUrl } from '../content';

export const ContactPage: React.FC = () => {
  const { lang } = useLanguage();
  const contactT = content.texts[lang].contact;
  const whatsappUrl = getWhatsAppUrl();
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
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle size={17} aria-hidden="true" />{contactT.whatsappButton}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          {content.github && (
            <a href={content.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Code2 size={17} aria-hidden="true" />{contactT.githubButton}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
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
