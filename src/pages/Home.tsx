import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../content';
import { ArrowDownRight, ArrowUpRight, Code2, Download, Sparkles } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { EmberCanvas } from '../components/EmberCanvas';
import { ClosingPiece } from '../components/ClosingPiece';

export const HomePage: React.FC = () => {
  const { lang } = useLanguage();
  const { hero, home } = content.texts[lang];
  const reduceMotion = useReducedMotion();
  const nameLetters = Array.from(content.name);

  return (
    <>
      <section className="forge-hero relative flex items-center overflow-hidden" aria-labelledby="home-title">
        <EmberCanvas />
        <div className="forge-vignette" aria-hidden="true" />
        <div className="site-container hero-grid relative z-10">
        <div>
          <motion.p initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-bg)]/85 px-4 py-2 text-xs font-semibold tracking-wide text-[var(--color-soft)] shadow-lg shadow-black/20 sm:text-sm">
            <span className="forge-status-dot" aria-hidden="true" />{hero.badge}
          </motion.p>

          <h1 id="home-title" aria-label={`${hero.headingLead} ${content.name}`} className="font-extrabold leading-[.78] tracking-[-.075em] text-[var(--color-text)]" style={{ fontFamily: 'var(--font-heading)' }}>
            <span className="block overflow-hidden pb-2 text-[clamp(2.5rem,6vw,5rem)] text-[var(--color-soft)]">
              {Array.from(hero.headingLead).map((letter, index) => <motion.span key={`${letter}-${index}`} aria-hidden="true" initial={reduceMotion ? false : { opacity: 0, y: '110%' }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.52, delay: reduceMotion ? 0 : 0.18 + index * 0.055, ease: [0.2, 0.8, 0.2, 1] }} className="inline-block">{letter === ' ' ? '\u00a0' : letter}</motion.span>)}
            </span>
            <span className="forge-name block whitespace-nowrap overflow-hidden pb-3 text-[var(--color-text)]">
              {nameLetters.map((letter, index) => <motion.span key={`${letter}-${index}`} aria-hidden="true" initial={reduceMotion ? false : { opacity: 0, y: '115%', rotateX: -35 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.34 + index * 0.075, ease: [0.16, 1, 0.3, 1] }} className="inline-block">{letter}</motion.span>)}
            </span>
          </h1>

          <motion.p initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.72 }} className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-soft)] sm:mt-7 sm:text-lg lg:text-xl">
            {hero.tagline}
          </motion.p>

          <div className="woven-divider my-6 max-w-md sm:my-7" aria-hidden="true"><span /></div>

          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.85 }} className="flex flex-col gap-3 sm:flex-row">
            <a href="/contact/" className="btn-primary min-h-12 gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">{hero.cta}<ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href="/portfolio/" className="btn-outline min-h-12 gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">{home.viewProjects}<ArrowDownRight size={17} aria-hidden="true" /></a>
          </motion.div>

          <HeroLinks lang={lang} reduceMotion={Boolean(reduceMotion)} />

          <p className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[10px] text-[var(--color-muted)] sm:mt-7 sm:text-xs"><Code2 size={15} aria-hidden="true" />{home.roles.join(' · ')}</p>
        </div>

        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: 18 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }} className="forge-art relative grid aspect-square w-full max-w-[27rem] place-items-center" aria-label={hero.visualCaption}>
          <div className="forge-orbit forge-orbit-one" aria-hidden="true" />
          <div className="forge-orbit forge-orbit-two" aria-hidden="true" />
          <div className="forge-sun" aria-hidden="true"><span>AC</span></div>
          <Sparkles className="forge-spark forge-spark-one" size={22} aria-hidden="true" />
          <Sparkles className="forge-spark forge-spark-two" size={15} aria-hidden="true" />
          <span className="forge-art-caption">{hero.visualLabel}</span>
          <span className="forge-art-foot">{hero.visualCaption}</span>
        </motion.div>
        </div>
      </section>

      <ClosingPiece label={home.closingPiece.label} owner={home.closingPiece.owner} location={home.closingPiece.location} />

      <section className="site-container home-summary" aria-labelledby="home-summary-title">
        <div className="home-summary-copy">
          <h2 id="home-summary-title">
            <span>{home.summary.heading}</span>
            <span className="home-summary-accent">{home.summary.accent}</span>
          </h2>
          <p>{home.summary.description}</p>
        </div>
      </section>
    </>
  );
};

const HeroLinks: React.FC<{ lang: 'en' | 'es'; reduceMotion: boolean }> = ({ lang, reduceMotion }) => {
  const labels = content.texts[lang].contact;
  const links = [
    {
      href: content.github,
      label: labels.heroGithubLabel,
      title: labels.heroGithubTitle,
      className: '',
      icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg>,
      external: true,
    },
    {
      href: content.linkedin,
      label: labels.heroLinkedinLabel,
      title: labels.heroLinkedinTitle,
      className: '',
      icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.98V9.4h2.95v9.5ZM6.46 8.1a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02 3.42ZM19 18.9h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.78V9.4h2.83v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.55 1.97 3.55 4.54v5.2Z" /></svg>,
      external: true,
    },
    {
      href: content.cv,
      label: labels.heroCvLabel,
      title: labels.heroCvTitle,
      className: 'hero-social-cv',
      icon: <><Download size={16} aria-hidden="true" /><span>CV</span></>,
      external: false,
    },
  ].filter((link) => link.href);

  return (
    <motion.nav
      className="hero-social-links"
      aria-label={lang === 'es' ? 'Enlaces de Angel' : "Angel's links"}
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.95 } } }}
    >
      {links.map((link, index) => (
        <motion.a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          title={link.title}
          className={`hero-social-link ${link.className}`}
          target={link.external ? '_blank' : undefined}
          rel={link.external ? 'noopener noreferrer' : undefined}
          download={!link.external ? true : undefined}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: reduceMotion ? 0 : index * 0.08 }}
        >
          {link.icon}
        </motion.a>
      ))}
    </motion.nav>
  );
};
