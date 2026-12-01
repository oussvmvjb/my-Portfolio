'use client';

import React from 'react';
import type { ProjectItem } from '@/types/content';
import { ExternalLink } from 'lucide-react';
import { Github } from '@/components/ui/Icons';
import Button from '@/components/ui/Button';

interface ProjectActionsProps {
  project: ProjectItem;
  labels?: {
    code?: string;
    live?: string;
  };
}

export default function ProjectActions({ project, labels }: ProjectActionsProps) {
  const hasGithub = Boolean(project.github && project.github.trim().length > 0);
  const hasLive = Boolean(project.live && project.live.trim().length > 0);

  if (!hasGithub && !hasLive) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 pt-2 sm:pt-2.5 border-t border-border/60">
      {hasGithub && (
        <Button
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="sm"
          className="flex-1 min-w-[70px] sm:min-w-[100px] justify-center text-[10px] sm:text-xs font-semibold px-2 py-1.5 sm:px-3 sm:py-2"
        >
          <Github className="size-3 sm:size-3.5 shrink-0" />
          <span className="truncate">{labels?.code || 'Source code'}</span>
        </Button>
      )}

      {hasLive && (
        <Button
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="sm"
          className="flex-1 min-w-[70px] sm:min-w-[100px] justify-center text-[10px] sm:text-xs font-semibold px-2 py-1.5 sm:px-3 sm:py-2 shadow-xs"
        >
          <ExternalLink className="size-3 sm:size-3.5 shrink-0" />
          <span className="truncate">{labels?.live || 'Live Demo'}</span>
        </Button>
      )}
    </div>
  );
}

