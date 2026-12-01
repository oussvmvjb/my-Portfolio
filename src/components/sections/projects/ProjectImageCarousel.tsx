'use client';

import React, { useMemo } from 'react';
import type { ProjectItem } from '@/types/content';
import Carousel, { CarouselEntry } from '@/components/ui/ReactBitsCarousel';
import { useTheme } from '@/lib/theme/ThemeProvider';
import {
  Monitor,
  Smartphone,
  Terminal,
  Sparkles,
  Brain,
  ShoppingCart,
  Cloud,
  BarChart3,
  Layers,
  Cpu,
  MessageSquare,
  Package,
  Calendar,
  Thermometer,
  Eye,
} from 'lucide-react';

interface ProjectImageCarouselProps {
  project: ProjectItem;
}

// Project-specific visual config
interface ProjectVisual {
  icon: React.ReactNode;
  accentColor: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  label: string;
  stat1?: { label: string; value: string };
  stat2?: { label: string; value: string };
  stat3?: { label: string; value: string };
}

function getProjectVisual(id: string, category: string[]): ProjectVisual {
  const isMobile = category.some((c) => /mobile|flutter|android/i.test(c));
  const isAi = category.some((c) => /ai|artificial|machine|automation/i.test(c));
  const isBackend = category.some((c) => /backend|api/i.test(c));

  switch (id) {
    case 'frepping':
      return {
        icon: <ShoppingCart className="size-8" />,
        accentColor: '#FFBE00',
        gradientFrom: '#1A160A',
        gradientVia: '#141008',
        gradientTo: '#1E1B0E',
        label: 'E-Commerce Platform',
        stat1: { label: 'Stack', value: 'Angular + FastAPI' },
        stat2: { label: 'DB', value: 'PostgreSQL + Redis' },
        stat3: { label: 'Search', value: 'Elasticsearch' },
      };
    case 'frepping-backend':
      return {
        icon: <Terminal className="size-8" />,
        accentColor: '#00CFFF',
        gradientFrom: '#091418',
        gradientVia: '#071012',
        gradientTo: '#0C1A1E',
        label: 'REST API Backend',
        stat1: { label: 'Runtime', value: 'FastAPI + Python' },
        stat2: { label: 'ORM', value: 'SQLAlchemy' },
        stat3: { label: 'Cache', value: 'Redis' },
      };
    case 'ai-marketing-workflows':
      return {
        icon: <Brain className="size-8" />,
        accentColor: '#EA4B71',
        gradientFrom: '#180A10',
        gradientVia: '#12070C',
        gradientTo: '#1E0E14',
        label: 'AI Automation',
        stat1: { label: 'Engine', value: 'n8n Workflows' },
        stat2: { label: 'AI', value: 'GPT + Gemini' },
        stat3: { label: 'Ops', value: 'Fully Automated' },
      };
    case 'win-na9ra':
      return {
        icon: <Monitor className="size-8" />,
        accentColor: '#22C55E',
        gradientFrom: '#091208',
        gradientVia: '#070F06',
        gradientTo: '#0C160A',
        label: 'Web Application',
        stat1: { label: 'UI', value: 'HTML + CSS' },
        stat2: { label: 'Type', value: 'Frontend Only' },
        stat3: { label: 'Target', value: 'Algerian Market' },
      };
    case 'marketflow':
      return {
        icon: <BarChart3 className="size-8" />,
        accentColor: '#7C3AED',
        gradientFrom: '#100A1A',
        gradientVia: '#0C0812',
        gradientTo: '#160E20',
        label: 'SaaS Platform',
        stat1: { label: 'UI', value: 'Next.js + TypeScript' },
        stat2: { label: 'API', value: 'FastAPI + n8n' },
        stat3: { label: 'Infra', value: 'Docker + Jenkins' },
      };
    case 'signvi-ai-fastapi':
      return {
        icon: <Eye className="size-8" />,
        accentColor: '#06B6D4',
        gradientFrom: '#091518',
        gradientVia: '#071012',
        gradientTo: '#0C1A1E',
        label: 'AI Vision API',
        stat1: { label: 'Runtime', value: 'FastAPI + PyTorch' },
        stat2: { label: 'Vision', value: 'OpenCV + MediaPipe' },
        stat3: { label: 'Task', value: 'Sign Recognition' },
      };
    case 'signvi-ai':
      return {
        icon: <Cpu className="size-8" />,
        accentColor: '#06B6D4',
        gradientFrom: '#091518',
        gradientVia: '#071012',
        gradientTo: '#0C1A1E',
        label: 'Sign Language AI',
        stat1: { label: 'UI', value: 'Angular + MediaPipe' },
        stat2: { label: 'Input', value: 'Real-time Camera' },
        stat3: { label: 'AI', value: 'Gesture Recognition' },
      };
    case 'back-619':
      return {
        icon: <Layers className="size-8" />,
        accentColor: '#F97316',
        gradientFrom: '#180D06',
        gradientVia: '#120A04',
        gradientTo: '#1E1108',
        label: 'Java Backend',
        stat1: { label: 'Runtime', value: 'Java' },
        stat2: { label: 'Pattern', value: 'REST API' },
        stat3: { label: 'Role', value: 'Server-Side Logic' },
      };
    case '619':
      return {
        icon: <Smartphone className="size-8" />,
        accentColor: '#7F52FF',
        gradientFrom: '#0E0A18',
        gradientVia: '#0A0812',
        gradientTo: '#14101E',
        label: 'Android App',
        stat1: { label: 'Lang', value: 'Kotlin' },
        stat2: { label: 'Platform', value: 'Android' },
        stat3: { label: 'Type', value: 'Mobile Client' },
      };
    case 'virtual-medical-coaching':
      return {
        icon: <MessageSquare className="size-8" />,
        accentColor: '#10B981',
        gradientFrom: '#091410',
        gradientVia: '#07100C',
        gradientTo: '#0C1A14',
        label: 'Medical Platform',
        stat1: { label: 'UI', value: 'Angular + SCSS' },
        stat2: { label: 'API', value: 'Java Spring Boot' },
        stat3: { label: 'AI', value: 'Groq Integration' },
      };
    case 'reservation-express':
      return {
        icon: <Calendar className="size-8" />,
        accentColor: '#3B82F6',
        gradientFrom: '#091018',
        gradientVia: '#070C12',
        gradientTo: '#0C141E',
        label: 'Booking App',
        stat1: { label: 'UI', value: 'Flutter + Dart' },
        stat2: { label: 'API', value: 'Java Backend' },
        stat3: { label: 'Platform', value: 'iOS + Android' },
      };
    case 'tableaux-vente':
      return {
        icon: <BarChart3 className="size-8" />,
        accentColor: '#F59E0B',
        gradientFrom: '#181208',
        gradientVia: '#120E06',
        gradientTo: '#1E160A',
        label: 'Sales Dashboard',
        stat1: { label: 'UI', value: 'Flutter + Dart' },
        stat2: { label: 'Type', value: 'Reporting App' },
        stat3: { label: 'View', value: 'Sales Analytics' },
      };
    case 'analyse-prodection':
      return {
        icon: <BarChart3 className="size-8" />,
        accentColor: '#06B6D4',
        gradientFrom: '#091518',
        gradientVia: '#071012',
        gradientTo: '#0C1A1E',
        label: 'Production Analysis',
        stat1: { label: 'UI', value: 'TypeScript' },
        stat2: { label: 'Type', value: 'Analytics Tool' },
        stat3: { label: 'Target', value: 'Production KPIs' },
      };
    case 'my-weather':
      return {
        icon: <Thermometer className="size-8" />,
        accentColor: '#60A5FA',
        gradientFrom: '#090E18',
        gradientVia: '#070B12',
        gradientTo: '#0C121E',
        label: 'Weather App',
        stat1: { label: 'UI', value: 'Flutter + Dart' },
        stat2: { label: 'Data', value: 'Weather API' },
        stat3: { label: 'Platform', value: 'iOS + Android' },
      };
    case 'stock-management':
      return {
        icon: <Package className="size-8" />,
        accentColor: '#FFBE00',
        gradientFrom: '#1A160A',
        gradientVia: '#141008',
        gradientTo: '#1E1B0E',
        label: 'Inventory System',
        stat1: { label: 'UI', value: 'Angular + TypeScript' },
        stat2: { label: 'Type', value: 'CRUD Management' },
        stat3: { label: 'Target', value: 'Stock Tracking' },
      };
    default:
      return {
        icon: isMobile ? (
          <Smartphone className="size-8" />
        ) : isAi ? (
          <Sparkles className="size-8" />
        ) : isBackend ? (
          <Terminal className="size-8" />
        ) : (
          <Monitor className="size-8" />
        ),
        accentColor: '#FFBE00',
        gradientFrom: '#12141A',
        gradientVia: '#0E1015',
        gradientTo: '#181C24',
        label: category[0] || 'Project',
        stat1: undefined,
        stat2: undefined,
        stat3: undefined,
      };
  }
}

export default function ProjectImageCarousel({ project }: ProjectImageCarouselProps) {
  const { mode } = useTheme();

  const carouselTheme: 'dark' | 'light' = useMemo(() => {
    if (typeof window !== 'undefined') {
      const isDark =
        mode === 'dark' ||
        (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      return isDark ? 'dark' : 'light';
    }
    return mode === 'light' ? 'light' : 'dark';
  }, [mode]);

  const items: CarouselEntry[] = useMemo(() => {
    // Use real screenshots if available
    if (project.images && project.images.length > 0) {
      return project.images.map((img, idx) => ({
        id: `${project.id}-img-${idx}`,
        image: img.src,
        alt: img.alt || `${project.title} screenshot ${idx + 1}`,
        title: project.title,
      }));
    }

    const visual = getProjectVisual(project.id, project.category);
    const accent = visual.accentColor;

    // ── Slide 1: Project overview card ──────────────────────────────────────
    const slide1 = (
      <div
        key="slide-1"
        className="w-full h-full flex flex-col justify-between p-3 sm:p-4 relative overflow-hidden select-none rounded-xl"
        style={{
          background: `linear-gradient(135deg, ${visual.gradientFrom} 0%, ${visual.gradientVia} 50%, ${visual.gradientTo} 100%)`,
        }}
      >
        {/* Cyber grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, ${accent} 1px, transparent 1px),
                              linear-gradient(to bottom, ${accent} 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />

        {/* Corner accent lines */}
        <div
          className="absolute top-0 left-0 w-10 h-10 pointer-events-none"
          style={{
            borderTop: `2px solid ${accent}40`,
            borderLeft: `2px solid ${accent}40`,
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-10 h-10 pointer-events-none"
          style={{
            borderBottom: `2px solid ${accent}40`,
            borderRight: `2px solid ${accent}40`,
          }}
        />

        {/* Top bar */}
        <div
          className="flex items-center justify-between pb-2 border-b"
          style={{ borderColor: `${accent}15` }}
        >
          <div className="flex items-center gap-1.5">
            <div className="size-1.5 rounded-full bg-red-500/70" />
            <div className="size-1.5 rounded-full bg-amber-500/70" />
            <div className="size-1.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] tracking-widest uppercase" style={{ color: `${accent}80` }}>
            {project.id}
          </span>
          <span
            className="size-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: `${accent}CC` }}
          />
        </div>

        {/* Center: icon + title + label */}
        <div className="flex-1 flex flex-col items-center justify-center gap-2 py-2 text-center">
          <div
            className="p-2.5 sm:p-3 rounded-xl border"
            style={{ color: accent, borderColor: `${accent}25`, background: `${accent}08` }}
          >
            {visual.icon}
          </div>
          <span className="font-display text-xs sm:text-sm font-bold text-fg tracking-wide line-clamp-1">
            {project.title}
          </span>
          <span
            className="font-mono text-[9px] sm:text-[10px] tracking-wider px-2 py-0.5 rounded"
            style={{ color: `${accent}CC`, background: `${accent}10`, border: `1px solid ${accent}20` }}
          >
            {visual.label.toUpperCase()}
          </span>
        </div>

        {/* Bottom status bar */}
        <div
          className="flex items-center justify-between pt-2 border-t text-[9px] sm:text-[10px] font-mono"
          style={{ borderColor: `${accent}15`, color: '#ffffff30' }}
        >
          <span>STATUS: ACTIVE</span>
          <span style={{ color: `${accent}CC` }}>VIEW 01 // OVERVIEW</span>
        </div>
      </div>
    );

    // ── Slide 2: Tech matrix card ────────────────────────────────────────────
    const slide2 = (
      <div
        key="slide-2"
        className="w-full h-full flex flex-col justify-between p-3 sm:p-4 relative overflow-hidden select-none rounded-xl"
        style={{
          background: `linear-gradient(135deg, ${visual.gradientTo} 0%, ${visual.gradientFrom} 100%)`,
        }}
      >
        {/* Scan line effect */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${accent} 2px, ${accent} 3px)`,
          }}
        />

        {/* Top bar */}
        <div
          className="flex items-center justify-between pb-2 border-b"
          style={{ borderColor: `${accent}15` }}
        >
          <div className="flex items-center gap-1.5">
            <Terminal className="size-3" style={{ color: accent }} />
            <span className="font-mono text-[9px] sm:text-[10px]" style={{ color: `${accent}CC` }}>
              TECH MATRIX
            </span>
          </div>
          <span className="font-mono text-[9px] sm:text-[10px] text-white/20">REV.2</span>
        </div>

        {/* Stats */}
        <div className="flex-1 flex flex-col justify-center gap-1.5 py-2">
          {visual.stat1 && (
            <div
              className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono px-2 py-1.5 rounded"
              style={{ background: `${accent}06`, border: `1px solid ${accent}15` }}
            >
              <span className="text-white/35">{visual.stat1.label.toUpperCase()}</span>
              <span className="font-semibold truncate max-w-[120px] sm:max-w-[150px]" style={{ color: accent }}>
                {visual.stat1.value}
              </span>
            </div>
          )}
          {visual.stat2 && (
            <div
              className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono px-2 py-1.5 rounded"
              style={{ background: '#00CFFF06', border: '1px solid #00CFFF15' }}
            >
              <span className="text-white/35">{visual.stat2.label.toUpperCase()}</span>
              <span className="font-semibold truncate max-w-[120px] sm:max-w-[150px] text-[#00CFFF]">
                {visual.stat2.value}
              </span>
            </div>
          )}
          {visual.stat3 && (
            <div
              className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono px-2 py-1.5 rounded"
              style={{ background: '#10B98106', border: '1px solid #10B98115' }}
            >
              <span className="text-white/35">{visual.stat3.label.toUpperCase()}</span>
              <span className="font-semibold truncate max-w-[120px] sm:max-w-[150px] text-emerald-400">
                {visual.stat3.value}
              </span>
            </div>
          )}
        </div>

        {/* Bottom status */}
        <div
          className="flex items-center justify-between pt-2 border-t text-[9px] sm:text-[10px] font-mono"
          style={{ borderColor: `${accent}15`, color: '#ffffff30' }}
        >
          <span>PIPELINE VERIFIED</span>
          <span style={{ color: '#00CFFF' }}>VIEW 02 // MATRIX</span>
        </div>
      </div>
    );

    return [slide1, slide2];
  }, [project]);

  return (
    <div className="relative w-full my-2 sm:my-3 overflow-hidden rounded-lg sm:rounded-xl bg-surface/40 border border-border/50">
      <div className="w-full relative h-[140px] xs:h-[160px] sm:h-[190px] lg:h-[220px]">
        <Carousel
          items={items}
          baseWidth="100%"
          aspectRatio={1.4}
          effect="tilt"
          indicator="dots"
          frame={false}
          arrows={false}
          loop={false}
          autoplay={false}
          theme={carouselTheme}
          peek={0}
          gap={8}
          radius={10}
          draggable
          round={false}
        />
      </div>
    </div>
  );
}
