import { ArrowUpRight } from 'lucide-react';
import ProjectVideo from '../components/ui/ProjectVideo';
import MicroLLMStudy from './MicroLLMStudy';
import { meta, projects } from '../data/portfolio';
import type { ProjectPageData } from '../data/projectPages';

export default function ProjectPage({ page }: { page: ProjectPageData }) {
  const project = projects.find(project => project.id === page.id);
  if (!project) throw Error('Missing portfolio data for ' + page.id);
  if (page.id === 'microllm') return <MicroLLMStudy project={project} description={page.description} />;
  return (
    <main className="shell project-page">
      <nav aria-label="Breadcrumb"><a href="/#all-projects">← All projects</a></nav>
      <article>
        <header>
          <p className="project-page-author">Case study by <a href="/#about">{meta.name}</a></p>
          <h1>{page.title}</h1>
          <p className="project-page-intro">{page.description}</p>
          {(project.demo || project.github) && <div className="hero-actions">
            {project.demo && <a href={project.demo} className="button button-primary">Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {project.github && <a href={project.github} className="button button-quiet">{project.githubLabel ?? 'View source'} <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {page.id === 'balicall' && <a href={project.github + '/pull/5'} className="button button-quiet">My transcription PR <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>}
        </header>
        {project.walkthrough && <figure className="detail-evidence">
          <ProjectVideo project={project} />
          <figcaption>{project.walkthrough.caption}</figcaption>
        </figure>}
        {page.sections.map(section => {
          const screen = 'screen' in section ? project.gallery?.find(item => item.label === section.screen) : undefined;
          return (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
              {'walkthrough' in section && <figure className="case-screen detail-evidence">
                <ProjectVideo project={{ title: section.heading, walkthrough: section.walkthrough }} />
                <figcaption>{section.walkthrough.caption}</figcaption>
              </figure>}
              {screen && <figure className="case-screen">
                <a href={screen.src} target="_blank" rel="noopener noreferrer">
                  <img src={screen.src} alt={screen.alt} loading="lazy" />
                  <span>View full size <ArrowUpRight size={15} aria-hidden="true" /></span>
                </a>
              </figure>}
            </section>
          );
        })}
      </article>
      <footer><a href="/#contact">Contact {meta.name} <ArrowUpRight size={16} aria-hidden="true" /></a></footer>
    </main>
  );
}
