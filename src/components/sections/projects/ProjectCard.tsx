'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import type { ProjectItem } from '@/types/content';
import Card from '@/components/ui/Card';
import ProjectTechStack from './ProjectTechStack';
import ProjectImageCarousel from './ProjectImageCarousel';
import ProjectActions from './ProjectActions';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
  labels: {
    code: string;
    live: string;
    featured: string;
    frontend?: string;
    backend?: string;
    database?: string;
    tools?: string;
  };
  layout?: 'grid' | 'list';
  locale?: string;
}

export default function ProjectCard({ project, labels, layout = 'grid', locale = 'en' }: ProjectCardProps) {
  const isLive = Boolean(project.live && project.live.trim().length > 0);
  const router = useRouter();
  const detailsHref = `/${locale}/projects/${project.id}`;

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('a') || target.closest('button')) return;
    router.push(detailsHref);
  };

  /*
   * Layout strategy for cross-card alignment:
   * The card is a flex-col. Every section has a FIXED or MIN height so that
   * the same section in neighbouring cards always starts at the same Y position.
   *
   *  ┌─────────────────────────────┐
   *  │ [A] Header (badge + title)  │  fixed 2-row height
   *  │ [B] Description             │  min-h so short text ≠ shift
   *  │ [C] Tech stack (3 + expand) │  min-h for the visible row + toggle row
   *  │ [D] Image carousel          │  exact fixed height
   *  │ [E] "View Case Study" btn   │  full-width, same height
   *  │ [F] Source / Live actions   │  flex-row, same height
   *  └─────────────────────────────┘
   *
   * Sections A–D are `flex-none` (don't grow/shrink).
   * Sections E–F sit at the bottom via `mt-auto` on their wrapper.
   */

  return (
    <Card
      onClick={handleCardClick}
      className={`
        group flex flex-col h-full relative overflow-hidden
        bg-surface/70 backdrop-blur-md
        border border-border/70
        hover:border-[#FFBE00]/50 hover:shadow-[0_8px_30px_rgba(255,190,0,0.08)]
        transition-all duration-300 hover:-translate-y-1.5
        p-3 sm:p-4 lg:p-5
        rounded-xl sm:rounded-2xl cursor-pointer
      `}
    >
      {/* Ambient hover glow — decorative only */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFBE00]/5 rounded-full blur-2xl pointer-events-none group-hover:bg-[#FFBE00]/10 transition-colors" />

      {/* ── A. Header: badge row + title ──────────────────────────────────── */}
      {/* flex-none → never shrinks; height driven by content (1 or 2 badge rows + title line) */}
      <div className="flex-none flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          {/* Badge row */}
          <div className="flex flex-wrap items-center gap-1 mb-1">
            <span className="font-mono text-[9px] sm:text-[10px] tracking-widest uppercase text-muted px-1.5 py-0.5 rounded bg-surface border border-border/60 truncate max-w-[8rem]">
              {project.id}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFBE00]/15 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-semibold text-[#FFBE00] border border-[#FFBE00]/30 font-mono">
                <Sparkles className="size-2 sm:size-2.5" />
                {labels.featured}
              </span>
            )}
          </div>

          {/* Title — always exactly 1 line */}
          <h3 className="text-sm sm:text-base lg:text-lg font-bold text-fg group-hover:text-primary transition-colors font-display line-clamp-1 leading-snug">
            {project.title}
          </h3>
        </div>

        {/* LIVE pill */}
        {isLive && (
          <div className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] sm:text-[10px] font-mono font-semibold">
            <span className="relative flex size-1.5 sm:size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-1.5 sm:size-2 bg-emerald-500" />
            </span>
            <span>LIVE</span>
          </div>
        )}
      </div>

      {/* ── B. Description — fixed height so it never pushes tech section down ── */}
      {/*
       * line-clamp-3 on mobile, line-clamp-3 on desktop.
       * min-h ensures cards with 1-line descriptions still reserve the same space.
       * Tailwind line-height for text-xs ≈ 1rem; 3 lines ≈ 3rem + leading.
       */}
      <div className="flex-none mt-2 sm:mt-2.5 min-h-[3.25rem] sm:min-h-[3.75rem]">
        <p className="text-[11px] sm:text-xs text-muted leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* ── C. Tech stack — first 3 badges always visible, rest expandable ───── */}
      {/*
       * min-h reserves space for 1 row of badges + the toggle button row.
       * When expanded, the card grows taller — this is intentional and correct:
       * the bottom buttons slide down together since they use mt-auto.
       */}
      <div className="flex-none min-h-[3.5rem] sm:min-h-[4rem]">
        <ProjectTechStack stack={project.stack} labels={labels} />
      </div>

      {/* ── D. Image carousel — always the same fixed height ─────────────────── */}
      <div className="flex-none">
        <ProjectImageCarousel project={project} />
      </div>

      {/* ── E + F. Bottom actions — always pinned to card bottom ─────────────── */}
      <div className="flex-none mt-auto pt-2 space-y-2">
        {/* View Case Study */}
        <a
          href={detailsHref}
          className="flex items-center justify-center gap-1.5 w-full py-1.5 sm:py-2 px-3 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold font-mono border border-[#FFC400]/30 bg-[#FFC400]/5 text-[#FFC400] hover:bg-[#FFC400]/10 hover:border-[#FFC400]/50 transition-all group/btn"
          onClick={(e) => e.stopPropagation()}
        >
          <span>View Case Study</span>
          <ArrowRight className="size-3 sm:size-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </a>

        {/* Source / Live links */}
        <ProjectActions project={project} labels={labels} />
      </div>
    </Card>
  );
}
