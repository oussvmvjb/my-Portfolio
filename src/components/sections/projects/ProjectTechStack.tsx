'use client';

import React, { useState, useRef, useEffect } from 'react';
import type { ProjectStack } from '@/types/content';
import {
  SiAngular,
  SiTypescript,
  SiThreedotjs,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiRedis,
  SiGit,
  SiGithub,
  SiKotlin,
  SiFlutter,
  SiDart,
  SiHtml5,
  SiCss,
  SiSass,
  SiN8N,
  SiDocker,
  SiJenkins,
  SiNextdotjs,
  SiSpring,
  SiElasticsearch,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { Code2, Server, Database, Wrench, Sparkles, Network, ChevronDown } from 'lucide-react';

interface ProjectTechStackProps {
  stack: ProjectStack;
  labels?: {
    frontend?: string;
    backend?: string;
    database?: string;
    tools?: string;
  };
}

function getTechIcon(tech: string) {
  const n = tech.trim().toLowerCase();
  if (n === 'angular') return <SiAngular className="size-3 text-[#DD0031]" />;
  if (n === 'typescript') return <SiTypescript className="size-3 text-[#3178C6]" />;
  if (n === 'three.js' || n === 'threejs') return <SiThreedotjs className="size-3 text-fg" />;
  if (n === 'python') return <SiPython className="size-3 text-[#3776AB]" />;
  if (n === 'fastapi') return <SiFastapi className="size-3 text-[#009688]" />;
  if (n === 'postgresql' || n === 'postgres') return <SiPostgresql className="size-3 text-[#4169E1]" />;
  if (n === 'redis') return <SiRedis className="size-3 text-[#DC382D]" />;
  if (n === 'elasticsearch') return <SiElasticsearch className="size-3 text-[#FEC514]" />;
  if (n === 'git') return <SiGit className="size-3 text-[#F05032]" />;
  if (n === 'github') return <SiGithub className="size-3 text-fg" />;
  if (n === 'java') return <FaJava className="size-3 text-[#ED8B00]" />;
  if (n === 'kotlin') return <SiKotlin className="size-3 text-[#7F52FF]" />;
  if (n === 'flutter') return <SiFlutter className="size-3 text-[#02569B]" />;
  if (n === 'dart') return <SiDart className="size-3 text-[#0175C2]" />;
  if (n === 'html' || n === 'html5') return <SiHtml5 className="size-3 text-[#E34F26]" />;
  if (n === 'css' || n === 'css3') return <SiCss className="size-3 text-[#1572B6]" />;
  if (n === 'scss' || n === 'sass') return <SiSass className="size-3 text-[#CC6699]" />;
  if (n === 'n8n') return <SiN8N className="size-3 text-[#EA4B71]" />;
  if (n === 'docker') return <SiDocker className="size-3 text-[#2496ED]" />;
  if (n === 'jenkins') return <SiJenkins className="size-3 text-[#D33833]" />;
  if (n === 'next.js' || n === 'nextjs') return <SiNextdotjs className="size-3 text-fg" />;
  if (n === 'spring boot' || n === 'spring') return <SiSpring className="size-3 text-[#6DB33F]" />;
  if (n === 'ai apis' || n === 'ai api') return <Sparkles className="size-3 text-[#FFBE00]" />;
  if (n === 'microservices') return <Network className="size-3 text-[#00CFFF]" />;
  return null;
}

function getAllTechs(stack: ProjectStack) {
  return [
    ...(stack.frontend || []),
    ...(stack.backend || []),
    ...(stack.database || []),
    ...(stack.tools || []),
  ];
}

function TechBadge({ tech }: { tech: string }) {
  const icon = getTechIcon(tech);
  return (
    <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-medium bg-surface/80 border border-border/70 text-fg hover:border-primary/40 transition-colors whitespace-nowrap">
      {icon}
      <span>{tech}</span>
    </span>
  );
}

const VISIBLE_COUNT = 3;

export default function ProjectTechStack({ stack, labels: _labels }: ProjectTechStackProps) {
  const [expanded, setExpanded] = useState(false);
  // innerRef → the div whose natural height we measure for the slide animation
  const innerRef = useRef<HTMLDivElement>(null);
  // animHeight → what we apply as `height` to the clipping wrapper
  const [animHeight, setAnimHeight] = useState<number>(0);

  const all = getAllTechs(stack);
  const visible = all.slice(0, VISIBLE_COUNT);
  const hidden = all.slice(VISIBLE_COUNT);
  const hasMore = hidden.length > 0;

  // Whenever expanded toggles, measure the natural height of the inner content
  useEffect(() => {
    if (!innerRef.current) return;
    // scrollHeight gives the full content height even when parent clips it
    setAnimHeight(expanded ? innerRef.current.scrollHeight : 0);
  }, [expanded]);

  if (all.length === 0) return null;

  return (
    <div className="pt-2 sm:pt-2.5">
      {/* Always-visible first 3 badges */}
      <div className="flex flex-wrap gap-1 sm:gap-1.5">
        {visible.map((tech, i) => (
          <TechBadge key={`v-${i}-${tech}`} tech={tech} />
        ))}
      </div>

      {hasMore && (
        <>
          {/*
           * Clipping wrapper: overflow-hidden + explicit height drives the animation.
           * The inner div is NOT clipped so scrollHeight is accurate.
           */}
          <div
            className="overflow-hidden transition-[height,opacity] duration-300 ease-in-out"
            style={{ height: animHeight, opacity: expanded ? 1 : 0 }}
          >
            {/* Inner content — ref measured for scrollHeight */}
            <div ref={innerRef} className="flex flex-wrap gap-1 sm:gap-1.5 pt-1.5">
              {hidden.map((tech, i) => (
                <TechBadge key={`h-${i}-${tech}`} tech={tech} />
              ))}
            </div>
          </div>

          {/* Toggle row */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setExpanded((p) => !p); }}
            className="mt-1.5 flex items-center gap-1 text-[9px] sm:text-[10px] font-mono font-semibold text-muted hover:text-primary transition-colors cursor-pointer"
          >
            <ChevronDown
              className={`size-3 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
            <span>{expanded ? 'Show less' : `+${hidden.length} more`}</span>
          </button>
        </>
      )}
    </div>
  );
}
