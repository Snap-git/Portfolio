import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Menu, X } from 'lucide-react';

type Props = {
  title: string;
  sections?: Record<string, string>;
  tone?: 'paper' | 'cream';
};

export default function ProjectNav({ title, sections, tone }: Props) {
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = Object.entries(sections ?? {});

  return (
    <nav className="project-nav" aria-label="Project navigation" data-tone={tone}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false); }}
      onKeyDown={e => {
        if (e.key === 'Escape' && expanded) {
          setExpanded(false);
          trigger.current?.focus();
        }
      }}>
      <Link to={sections ? '/#projects' : '/#about'} aria-label={title + (sections ? ' — Back to portfolio projects' : ' — Back to about')}>
        <ArrowLeft size={18} aria-hidden />{title}
      </Link>
      {sections && <>
        <button type="button" ref={trigger} aria-label="Project sections" aria-expanded={expanded}
          aria-controls="section-links" onClick={() => setExpanded(!expanded)}>
          {expanded ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div id="section-links" data-expanded={expanded}>
          {links.map(([id, label]) => <a key={id} href={'#' + id}
            onClick={() => setExpanded(false)}>{label}</a>)}
        </div>
      </>}
    </nav>
  );
}
