import type { Project } from '../../data/portfolio';

export default function ProjectVideo({ project }: { project: Project }) {
  const { walkthrough, image, title } = project;
  if (!walkthrough) return null;
  return <video className="study-video" controls muted={!walkthrough.withSound} playsInline preload="none"
    style={{ aspectRatio: walkthrough.aspectRatio }}
    src={walkthrough.src} poster={walkthrough.poster ?? image?.src}
    aria-label={title + ' walkthrough. ' + walkthrough.caption} />;
}
