import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Project } from '../data/content';

export default function ProjectImage({ project }: { project: Project }) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  if (failedSource === project.image) {
    return (
      <div className="project-image-fallback" role="img" aria-label={`${project.title}: image unavailable`}>
        <span aria-hidden="true" className="project-image-fallback-mark">◇</span>
        <span aria-hidden="true">Image unavailable</span>
      </div>
    );
  }

  return (
    <motion.img
      src={project.image}
      alt={project.artifact?.alt ?? project.title}
      onError={() => setFailedSource(project.image)}
      className={`absolute inset-0 w-full h-full ${project.artifact ? 'object-contain bg-black' : 'object-cover'}`}
      variants={{
        rest: { filter: project.artifact ? 'none' : 'grayscale(0.85) brightness(0.8)', scale: 1 },
        hover: { filter: project.artifact ? 'none' : 'grayscale(0) brightness(0.95)', scale: project.artifact ? 1 : 1.05 },
      }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
