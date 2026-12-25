import { forwardRef } from 'react';
import { motion, useIsPresent } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Boxes, Braces, ChartNoAxesCombined, Network, Route, Wallet, Waypoints } from 'lucide-react';
import useReducedMotion from '../../hooks/useReducedMotion';
import type { Project } from '../../data/portfolio';
import { findProjectPageById } from '../../data/projectPages';
import { GithubIcon } from './SocialIcons';
import FilmPreview, { type OpenProject } from './FilmPreview';

const symbols = {
  stockflowml: ChartNoAxesCombined, nexscan: Network, 'rl-minigrid': Route,
  'carl-dtn': Waypoints, 'bnb-staking': Boxes, caiss: Braces, bonku: Wallet,
};

interface ProjectCardProps {
  project: Project;
  index: number;
  anchor?: string;
  hidden: boolean;
  onDetails: OpenProject;
}

const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard({ project, index, anchor, hidden, onDetails }, ref) {
  const reduce = useReducedMotion();
  const present = useIsPresent();
  const page = findProjectPageById(project.id);
  const Symbol = symbols[project.id as keyof typeof symbols] ?? Braces;
  return (
    <motion.article ref={ref} layout={reduce ? false : 'position'} inert={!present}
      className={'project-card' + (project.walkthrough ? '' : ' compact-project')} id={anchor}
      data-project={project.id} hidden={hidden} tabIndex={-1} aria-label={project.title}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.14 } }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: reduce ? 0 : 0.32, delay: reduce ? 0 : (index % 3) * 0.06, layout: { duration: 0.32 } }}>
      {project.walkthrough && <FilmPreview project={project} onDetails={onDetails} />}
      <div className="project-content">
        <div className="project-categories work-mono">
          {!project.walkthrough && <Symbol size={21} aria-hidden="true" />}
          {project.category.map(category => category === 'ml' ? 'ML / RL' : category.toUpperCase()).join(' · ')}
        </div>
        <h3>{project.id === 'indogovrag' ? 'Acuan' : project.title}</h3>
        <p>{project.trackSummary ?? project.description}</p>
        <div className="project-links">
          <button type="button" onClick={event => onDetails(project, event.currentTarget)}
            aria-label={'View ' + project.title + ' details'} aria-haspopup="dialog">Details <ArrowRight size={15} /></button>
          {page && <a href={page.path} aria-label={'Read the ' + project.title + ' case study'}>Case study <ArrowUpRight size={15} /></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-demo">
            Live demo <ArrowUpRight size={15} />
          </a>}
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-source"
            title={project.githubLabel ?? 'View source on GitHub'}
            aria-label={'View ' + (project.githubLabel ?? project.title + ' source') + ' on GitHub'}>
            <GithubIcon size={17} />
          </a>}
        </div>
      </div>
    </motion.article>
  );
});

export default ProjectCard;
