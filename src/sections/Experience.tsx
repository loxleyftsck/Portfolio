import { ArrowUpRight } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { buildYears } from '../data/buildHistory';

export default function Experience() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="track-record-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="track-record-title">Track Record</h2>
          <p>Selected projects grouped by when their public GitHub repositories were created.</p>
        </div>
        {buildYears.map(({ year, entries }, index) => (
          <details className="build-year" key={year} open={index === 0}>
            <summary><span>{year}</span><span>{entries.length} {entries.length === 1 ? 'project' : 'projects'}</span></summary>
            <ol className="build-list">
              {entries.map(entry => (
                <li key={entry.id}>
                  <div className="build-date">
                    <span>{entry.relatedRepo ? entry.repoName + ' repository created' : 'Repository created'}</span>
                    <time dateTime={entry.isoDate}>{entry.date}</time>
                  </div>
                  <div className="build-project">
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                    <a href={entry.href} target="_blank" rel="noopener noreferrer">View {entry.repoName} on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
                  </div>
                </li>
              ))}
            </ol>
          </details>
        ))}
        <details className="build-year career-summary">
          <summary><span>Career milestones</span></summary>
          <div className="experience-grid">
            {experiences.map(item => <div key={item.year} className="experience-item">
              <p className="experience-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>)}
          </div>
        </details>
      </div>
    </section>
  );
}
