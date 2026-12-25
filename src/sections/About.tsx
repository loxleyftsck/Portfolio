import { ArrowUpRight, Plus } from 'lucide-react';
import { skillGroups, meta, projects, social } from '../data/portfolio';
import Reveal from '../components/ui/Reveal';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="shell">
        <Reveal className="about-intro">
          <div className="profile-asset">
            <div className="portrait-frame">
              <img src="/portrait-cafe.webp" alt={`${meta.fullName} standing in front of a coffee shop`} width="960" height="1200" loading="lazy" decoding="async" />
            </div>
            <div className="portrait-secondary">
              <img src="/portrait.webp" alt={`${meta.fullName} in a suit`} width="720" height="960" loading="lazy" decoding="async" />
            </div>
            <div className="profile-caption"><span>HG / RESEARCH PROFILE</span><span>JAKARTA, ID</span></div>
          </div>
          <div className="about-copy">
            <p className="about-kicker">THE PERSON BEHIND THE SYSTEMS / 01</p>
            <h2>Curious about<br /><span className="muted-heading">how things connect.</span></h2>
            <p>I’m {meta.fullName}, an AI engineer based in {meta.location}.</p>
            <p>My work began with routing in disconnected networks: how can a message find its way when there is no reliable path? That question grew into an interest in systems that make decisions with incomplete information.</p>
            <p>Today I explore retrieval, multi-agent systems, and applied machine learning. I enjoy working through the full process: shaping the data, building a useful interface, and making experiments easier to reproduce.</p>
            <div className="about-notes"><span>RETRIEVAL & SOURCES</span><span>MULTI-AGENT SYSTEMS</span><span>REPRODUCIBLE ML</span></div>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">Connect on LinkedIn <ArrowUpRight size={17} /></a>
          </div>
        </Reveal>
        <div id="research" className="about-research">
          <h3>Research</h3>
          {projects.filter(project => project.id === 'carl-dtn' || project.id === 'rl-minigrid').map(project => (
            <a key={project.id} href={project.github} target="_blank" rel="noopener noreferrer">
              {project.title} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => <Reveal key={group.label} delay={index * 0.04}>
            <details className="skill-group" open>
              <summary>{group.label}<Plus size={17} /></summary>
              <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </details>
          </Reveal>)}
        </div>
      </div>
    </section>
  );
}
