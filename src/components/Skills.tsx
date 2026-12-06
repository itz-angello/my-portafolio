import React, { memo, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { Gauge, MonitorSmartphone, RefreshCw, type LucideIcon } from 'lucide-react';
import {
  siCss,
  siGithub,
  siGit,
  siHtml5,
  siJavascript,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import { useLanguage } from '../context/LanguageContext';
import { skills, type Skill, type SkillCategory, type SkillIcon } from '../content/skills';

type Filter = 'all' | SkillCategory;

const brandIcons: Partial<Record<SkillIcon, SimpleIcon[]>> = {
  html5: [siHtml5],
  'css-tailwind': [siCss, siTailwindcss],
  javascript: [siJavascript],
  typescript: [siTypescript],
  'react-vite': [siReact, siVite],
  git: [siGit],
  github: [siGithub],
};

const lucideIcons: Partial<Record<SkillIcon, LucideIcon>> = {
  responsive: MonitorSmartphone,
  restoration: RefreshCw,
  performance: Gauge,
};

const SkillLogo: React.FC<{ icon: SkillIcon; active?: boolean; large?: boolean }> = ({ icon, active = false, large = false }) => {
  const icons = brandIcons[icon];
  if (icons) return <span className={`skills-logo${large ? ' is-large' : ''}${active ? ' is-active' : ''}`} aria-hidden="true">{icons.map((item) => <svg key={item.title} viewBox="0 0 24 24" focusable="false" style={{ '--brand-color': `#${item.hex}` } as React.CSSProperties}><path d={item.path} /></svg>)}</span>;
  const Icon = lucideIcons[icon] ?? Gauge;
  return <span className={`skills-logo is-lucide${large ? ' is-large' : ''}${active ? ' is-active' : ''}`} aria-hidden="true"><Icon strokeWidth={1.8} /></span>;
};

interface SkillNodeProps {
  skill: Skill;
  lang: 'en' | 'es';
  categoryName: string;
  labelPrefix: string;
  selected: boolean;
  related: boolean;
  filtered: boolean;
  dimmed: boolean;
  reduceMotion: boolean;
  nodeRef: (id: string, node: HTMLButtonElement | null) => void;
  onSelect: (id: string) => void;
  onNodeMove: () => void;
  onKeyNavigation: (event: React.KeyboardEvent<HTMLButtonElement>, id: string) => void;
}

const SkillNode = memo(({ skill, lang, categoryName, labelPrefix, selected, related, filtered, dimmed, reduceMotion, nodeRef, onSelect, onNodeMove, onKeyNavigation }: SkillNodeProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const pointer = useRef({ id: -1, x: 0, y: 0, dragging: false });
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const setRef = useCallback((node: HTMLButtonElement | null) => {
    buttonRef.current = node;
    nodeRef(skill.id, node);
  }, [nodeRef, skill.id]);

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !window.matchMedia('(min-width: 640px)').matches) return;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    event.currentTarget.setPointerCapture(event.pointerId);
    onSelect(skill.id);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerId !== pointer.current.id || pointer.current.id === -1) return;
    if (!pointer.current.dragging && Math.hypot(event.clientX - pointer.current.x, event.clientY - pointer.current.y) < 3) return;
    pointer.current.dragging = true;
    event.preventDefault();
    x.set(x.get() + event.movementX);
    y.set(y.get() + event.movementY);
    onNodeMove();
  };

  const settle = () => {
    pointer.current.id = -1;
    if (!pointer.current.dragging) return;
    pointer.current.dragging = false;
    if (reduceMotion) {
      x.set(0);
      y.set(0);
      onNodeMove();
      return;
    }
    animate(x, 0, { type: 'spring', stiffness: 230, damping: 23, onUpdate: onNodeMove });
    animate(y, 0, { type: 'spring', stiffness: 230, damping: 23, onUpdate: onNodeMove });
  };

  return (
    <motion.button
      ref={setRef}
      type="button"
      className={`skills-node${selected ? ' is-selected' : ''}${related ? ' is-related' : ''}${filtered ? ' is-filtered' : ''}${dimmed ? ' is-muted' : ''}`}
      style={{ x, y }}
      title={skill.name[lang]}
      aria-label={`${labelPrefix} ${skill.name[lang]} · ${categoryName}`}
      aria-pressed={selected}
      onClick={() => onSelect(skill.id)}
      onPointerEnter={() => { if (!window.matchMedia('(hover: none)').matches) onSelect(skill.id); }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={settle}
      onPointerCancel={settle}
      onKeyDown={(event) => onKeyNavigation(event, skill.id)}
      drag={false}
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 22 }}
    >
      <SkillLogo icon={skill.icon} active={selected || related} />
      <span className="skills-node-label">{skill.shortName?.[lang] ?? skill.name[lang]}</span>
    </motion.button>
  );
});

export const Skills: React.FC = () => {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedId, setSelectedId] = useState(skills[0]?.id ?? '');
  const mapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const nodeRefs = useRef(new Map<string, HTMLButtonElement>());
  const lineRefs = useRef(new Map<string, SVGPathElement>());
  const selected = skills.find((skill) => skill.id === selectedId) ?? skills[0];
  const categoryLabels = t.skills.categories;
  const categoryName = (group: SkillCategory) => categoryLabels[group];

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: t.skills.filterAll, count: skills.length },
    { id: 'languages', label: categoryLabels.languages, count: skills.filter((skill) => skill.group === 'languages').length },
    { id: 'tools', label: categoryLabels.tools, count: skills.filter((skill) => skill.group === 'tools').length },
    { id: 'craft', label: categoryLabels.craft, count: skills.filter((skill) => skill.group === 'craft').length },
  ];

  const updateLines = useCallback(() => {
    const board = mapRef.current;
    if (!board || !selected) return;
    const boardRect = board.getBoundingClientRect();
    const from = nodeRefs.current.get(selected.id)?.getBoundingClientRect();
    if (!from) return;
    const startX = from.left + from.width / 2 - boardRect.left;
    const startY = from.top + from.height / 2 - boardRect.top;
    selected.related.forEach((id) => {
      const to = nodeRefs.current.get(id)?.getBoundingClientRect();
      const path = lineRefs.current.get(id);
      if (!to || !path) return;
      const endX = to.left + to.width / 2 - boardRect.left;
      const endY = to.top + to.height / 2 - boardRect.top;
      const curve = Math.max(12, Math.min(38, Math.abs(endX - startX) * .12));
      const direction = endX >= startX ? 1 : -1;
      path.setAttribute('d', `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${(startX + curve * direction).toFixed(1)} ${startY.toFixed(1)}, ${(endX - curve * direction).toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    });
  }, [selected]);

  const scheduleLineUpdate = useCallback(() => {
    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      updateLines();
    });
  }, [updateLines]);

  useLayoutEffect(() => {
    updateLines();
    const board = mapRef.current;
    if (!board) return;
    const observer = new ResizeObserver(updateLines);
    observer.observe(board);
    window.addEventListener('resize', updateLines, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateLines);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, [updateLines]);

  const registerNode = useCallback((id: string, node: HTMLButtonElement | null) => {
    if (node) nodeRefs.current.set(id, node);
    else nodeRefs.current.delete(id);
  }, []);

  const selectSkill = useCallback((id: string) => setSelectedId(id), []);

  const handleKeyNavigation = useCallback((event: React.KeyboardEvent<HTMLButtonElement>, id: string) => {
    const keys: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: window.matchMedia('(max-width: 639px)').matches ? 4 : 5,
      ArrowUp: window.matchMedia('(max-width: 639px)').matches ? -4 : -5,
    };
    const move = keys[event.key];
    if (move === undefined) return;
    event.preventDefault();
    const index = skills.findIndex((skill) => skill.id === id);
    const next = skills[(index + move + skills.length) % skills.length];
    nodeRefs.current.get(next.id)?.focus();
  }, []);

  const related = useMemo(() => new Set(selected?.related ?? []), [selected]);
  const ordered = useMemo(() => [...skills].sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang)), [lang]);

  return (
    <section id="skills" className="skills-page" aria-labelledby="skills-title">
      <header className="skills-heading">
        <h1 id="skills-title">{t.skills.heading}</h1>
        <p>{t.skills.workshopDescription}</p>
      </header>

      <div className="skills-filters" role="group" aria-label={t.skills.heading}>
        {filters.map((item) => <button key={item.id} type="button" aria-pressed={filter === item.id} className={`skills-filter${filter === item.id ? ' is-active' : ''}`} onClick={() => setFilter(item.id)}><span>{item.label}</span><span className="skills-filter-count">{item.count}</span></button>)}
        <span className="skills-drag-hint"><span aria-hidden="true">↔</span>{t.skills.dragHint}</span>
      </div>

      <div className="skills-main-grid">
        <div className="skills-network-area" ref={mapRef}>
          <svg className="skills-network-lines" aria-hidden="true" focusable="false">
            {selected?.related.map((id) => <path key={`${selected.id}-${id}`} ref={(node) => { if (node) lineRefs.current.set(id, node); else lineRefs.current.delete(id); }} className="skills-network-line" pathLength="1" />)}
          </svg>
          <div className="skills-network-grid" role="group" aria-label={t.skills.heading}>
            {skills.map((skill) => <SkillNode key={skill.id} skill={skill} lang={lang} categoryName={categoryName(skill.group)} labelPrefix={t.skills.selectSkill} selected={selected?.id === skill.id} related={related.has(skill.id)} filtered={filter !== 'all' && skill.group !== filter} dimmed={Boolean(selected && selected.id !== skill.id && !related.has(skill.id))} reduceMotion={Boolean(reduceMotion)} nodeRef={registerNode} onSelect={selectSkill} onNodeMove={scheduleLineUpdate} onKeyNavigation={handleKeyNavigation} />)}
          </div>
        </div>

        {selected && <section className="skills-detail" aria-live="polite" aria-atomic="true" aria-labelledby="skills-detail-title">
          <div className="skills-detail-topline"><span>{categoryName(selected.group)}</span><span>{String(skills.indexOf(selected) + 1).padStart(2, '0')} / {String(skills.length).padStart(2, '0')}</span></div>
          <div className="skills-detail-logo"><SkillLogo icon={selected.icon} active large /></div>
          <h2 id="skills-detail-title">{selected.name[lang]}</h2>
          {selected.usage && <p className="skills-usage"><span>{t.skills.usageLabel}</span>{selected.usage[lang]}</p>}
          <p className="skills-detail-description">{selected.description[lang]}</p>
          <div className="skills-related">
            <h3>{t.skills.relatedNodes}</h3>
            <div>{selected.related.map((id) => { const skill = skills.find((item) => item.id === id); return skill ? <button key={id} type="button" onClick={() => selectSkill(id)}>{skill.name[lang]}<span aria-hidden="true">↗</span></button> : null; })}</div>
          </div>
        </section>}
      </div>

      <nav className="skills-index" aria-label={t.skills.indexTitle}>
        <h2>{t.skills.indexTitle}</h2>
        <div>{ordered.map((skill) => <button key={skill.id} type="button" className={selected?.id === skill.id ? 'is-active' : ''} onClick={() => selectSkill(skill.id)} aria-current={selected?.id === skill.id ? 'true' : undefined}><span>{skill.name[lang].charAt(0)}</span>{skill.name[lang]}</button>)}</div>
      </nav>
    </section>
  );
};
