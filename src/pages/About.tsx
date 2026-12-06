import React from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../content';
import { Services } from '../components/Services';

interface AnimatedStatProps {
  count: number;
  suffix?: string;
  label: string;
}

type AboutIntroCopy = (typeof content.texts)['en']['about']['intro'];
type AboutWord = AboutIntroCopy['words'][number];

const ScrollWord: React.FC<{ word: AboutWord; progress: MotionValue<number> }> = ({ word, progress }) => {
  const isFirst = word.text === 'DISCIPLINE' || word.text === 'DISCIPLINA';
  const start = isFirst ? 0 : word.at;
  const end = isFirst ? .001 : Math.min(.99, word.at + .03);
  const opacity = useTransform(progress, (value) => isFirst ? word.depth : Math.max(0, Math.min(1, (value - start) / (end - start))) * word.depth);
  const scale = useTransform(progress, [start, end], isFirst ? [1, 1] : [.8, 1]);
  const y = useTransform(progress, [start, end], isFirst ? [0, 0] : [12, 0]);
  return <span className={`about-intro-word-position${isFirst ? ' is-first' : ''}${word.mobile ? ' is-mobile' : ''}`} style={{ left: `${word.x}%`, top: `${word.y}%`, '--word-x': `${word.x}%`, '--word-size': `${word.size}rem` } as React.CSSProperties}><motion.span className="about-intro-word-motion" style={{ rotate: word.rot, opacity, scale, y }}><span className={`about-intro-word tone-${word.tone}`}>{word.text}</span></motion.span></span>;
};

const PhraseLetter: React.FC<{ char: string; index: number; count: number; progress: MotionValue<number> }> = ({ char, index, count, progress }) => {
  const opacity = useTransform(progress, [.3 + index / count * .4, .3 + (index + 1) / count * .4], [.25, 1]);
  return <motion.span className="about-intro-letter" style={{ opacity }}>{char}</motion.span>;
};

const AnimatedAboutIntro: React.FC<{ intro: AboutIntroCopy; lead: string; photo: string; photoAlt: string }> = ({ intro, lead, photo, photoAlt }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: .01 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const blurPx = useTransform(scrollYProgress, [.7, .88], [0, 10]);
  const cloudOpacity = useTransform(scrollYProgress, [.7, .88, 1], [1, .25, 0]);
  const cloudFilter = useTransform(blurPx, (value) => `blur(${value}px)`);
  const phraseOpacity = useTransform(scrollYProgress, [.3, .35, .7, .88, 1], [0, 1, 1, .25, 0]);
  const quoteOpacity = useTransform(scrollYProgress, [.88, .96, 1], [0, 1, 1]);
  const quoteY = useTransform(scrollYProgress, [.88, 1], [64, 0]);

  return (
    <section ref={sectionRef} className="about-intro-scroll" aria-label={intro.phrase}>
      <div className="about-intro-sticky" style={isInView ? { willChange: 'transform, opacity, filter' } : undefined}>
        <motion.div className="about-intro-cloud" aria-hidden="true" style={{ opacity: cloudOpacity, filter: cloudFilter }}>
          {intro.words.map((word, index) => <ScrollWord key={`${word.text}-${index}`} word={word} progress={scrollYProgress} />)}
        </motion.div>
        <motion.h1 className="about-intro-phrase" style={{ opacity: phraseOpacity, filter: cloudFilter }}>
          <span className="sr-only">{intro.phrase}</span>
          <span className="about-intro-letters" aria-hidden="true">{Array.from(intro.phrase).map((char, index) => <PhraseLetter key={`${char}-${index}`} char={char} index={index} count={intro.phrase.length} progress={scrollYProgress} />)}</span>
        </motion.h1>
        <motion.div className={`about-intro-quote${photo ? ' has-photo' : ' no-photo'}`} style={{ opacity: quoteOpacity, y: quoteY }}>
          {photo && <img src={photo} alt={photoAlt} width={720} height={900} />}
          <blockquote>{lead}</blockquote>
        </motion.div>
      </div>
    </section>
  );
};

const StaticAboutIntro: React.FC<{ intro: AboutIntroCopy; lead: string; photo: string; photoAlt: string }> = ({ intro, lead, photo, photoAlt }) => {
  return (
  <section className="about-intro-static" aria-labelledby="about-intro-static-title">
    <div className="about-intro-cloud-static" aria-hidden="true">{intro.words.map((word, index) => <span className={`${word.mobile ? 'is-mobile ' : ''}tone-${word.tone}`} key={`${word.text}-${index}`}>{word.text}</span>)}</div>
    <h1 id="about-intro-static-title">{intro.phrase}</h1>
    <div className="about-intro-quote-static">{photo && <img src={photo} alt={photoAlt} width={720} height={900} />}<blockquote>{lead}</blockquote></div>
  </section>
  );
};

const AboutScrollIntro: React.FC<{ intro: AboutIntroCopy; lead: string; photo: string; photoAlt: string }> = ({ intro, lead, photo, photoAlt }) => {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? <StaticAboutIntro intro={intro} lead={lead} photo={photo} photoAlt={photoAlt} /> : <AnimatedAboutIntro intro={intro} lead={lead} photo={photo} photoAlt={photoAlt} />;
};

const AnimatedStat: React.FC<AnimatedStatProps> = ({ count, suffix = '', label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(0);
  const display = useTransform(value, (current) => `${Math.round(current)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      value.set(count);
      return;
    }
    const controls = animate(value, count, { duration: 1.15, ease: 'easeOut' });
    return controls.stop;
  }, [count, inView, reduceMotion, value]);

  return <div ref={ref} className="about-real-stat"><motion.strong>{display}</motion.strong><span>{label}</span></div>;
};

export const AboutPage: React.FC = () => {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const aboutT = content.texts[lang].about;
  const enter = reduceMotion ? false : { opacity: 0, y: 18 };

  return (
    <>
      <AboutScrollIntro intro={aboutT.intro} lead={aboutT.lead} photo={content.photo} photoAlt={aboutT.photoAlt} />
      <article className="about-profile site-container site-page">
        <motion.header initial={enter} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.55 }} className="about-profile-heading">
          <span className="about-profile-eyebrow"><Sparkles size={15} aria-hidden="true" />{aboutT.heading}</span>
          <h1>{content.name}</h1>
          <p>{aboutT.lead}</p>
        </motion.header>

        <div className={`about-profile-grid${content.photo ? ' has-photo' : ' no-photo'}`}>
          {content.photo && <motion.figure initial={enter} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.6, delay: 0.06 }} className="about-photo-frame">
            <img src={content.photo} alt={aboutT.photoAlt} width={720} height={900} loading="lazy" />
          </motion.figure>}

          <motion.div initial={enter} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.6, delay: 0.12 }} className="about-story">
            <h2>{aboutT.bio}</h2>
            <p>{aboutT.scrubText}</p>
            <p className="about-story-subnote">{aboutT.subnote}</p>

            <div className="about-now-using">
              <span>{aboutT.nowUsingTitle}</span>
              <div>{aboutT.nowUsingTools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            </div>

            {content.cv && <a href={content.cv} download className="btn-outline mt-7 inline-flex gap-2"><Download size={16} aria-hidden="true" />{aboutT.cvDownload}</a>}
          </motion.div>
        </div>

        {aboutT.stats.length > 0 && <div className="about-real-stats">{aboutT.stats.map((stat) => <AnimatedStat key={stat.label} count={stat.count} suffix={stat.suffix} label={stat.label} />)}</div>}
      </article>
      <Services />
    </>
  );
};
