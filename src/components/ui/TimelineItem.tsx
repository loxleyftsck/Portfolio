import { ArrowUpRight, ChevronRight } from 'lucide-react';
import type { milestones } from '../../data/milestones';

interface TimelineItemProps {
  item: typeof milestones[number];
  current: string;
  select: (value: string) => void;
}

export default function TimelineItem({ item, current, select }: TimelineItemProps) {
  const active = current === item.id;
  return <div className="career-step">
    <button type="button" aria-expanded={active} aria-controls={'story-' + item.id}
      onClick={event => {
        const button = event.currentTarget;
        select(item.id);
        if (window.matchMedia('(max-width: 760px)').matches) {
          requestAnimationFrame(() => button.scrollIntoView({ behavior: 'instant' }));
        }
      }}>
      <span>{item.period}</span>
      <strong>{item.title}</strong>
      <small>{item.context}</small>
      <ChevronRight aria-hidden="true" size={19} />
    </button>
    <article id={'story-' + item.id} hidden={!active} aria-label={item.title}>
      {item.image ? <img src={item.image} alt="" loading="lazy" width="640" height="360" /> :
        <div className="career-year" aria-hidden="true">{item.period}</div>}
      <h3>{item.heading}</h3>
      <p>{item.body}</p>
      <div className="journey-links">
        {item.links.map(link => <a key={link.href} className="text-link" href={link.href}
          target={link.href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer">
          {link.label} <ArrowUpRight size={16} aria-hidden="true" />
        </a>)}
      </div>
    </article>
  </div>;
}
