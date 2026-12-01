'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

export type IntroPhase =
  | 'loading'         // Assets loading, cyber backdrop, progress bar
  | 'arrival'         // Robot flies down from high into screen center
  | 'wakeUp'          // Optics power on (cyan pulse), diagnostics lock
  | 'wave'            // Friendly robotic greeting wave + head tilt
  | 'rotate360'       // 360-degree body turntable showcasing Bumblebee armor
  | 'takeoff'         // Anticipation dip + explosive thruster surge
  | 'backflip'        // Realistic 360-degree backward somersault with leg tuck
  | 'flying'          // Dynamic aerodynamic flight hover facing visitor
  | 'exitRight'       // Banks right and accelerates off the right edge of viewport
  | 'reveal'          // Backdrop dissolves, website content revealed
  | 'returnFromRight' // Robot re-enters from beyond the right edge, curves to top-right home
  | 'companionIdle';  // Autonomous companion active in top-right corner

interface RobotIntroContextType {
  phase: IntroPhase;
  setPhase: (phase: IntroPhase) => void;
  progress: number;
  statusText: string;
  isAppReady: boolean;
  skipIntro: () => void;
  replayIntro: () => void;
  isIntroActive: boolean;
  hasMounted: boolean;
  introCompleted: boolean;
}

const RobotIntroContext = createContext<RobotIntroContextType | null>(null);

export function useRobotIntro() {
  const context = useContext(RobotIntroContext);
  if (!context) {
    throw new Error('useRobotIntro must be used within a RobotIntroProvider');
  }
  return context;
}

const STORAGE_KEY = 'robot-intro-completed-v1';

const STATUS_MESSAGES: Record<string, string> = {
  loading: 'INITIALIZING AUTOBOT PROTOCOL // NEXUS-01',
  arrival: 'INCOMING CARRIER SIGNAL DETECTED',
  wakeUp: 'CALIBRATING OPTICAL SENSORS... ONLINE',
  wave: 'GREETINGS, VISITOR // ESTABLISHING HANDSHAKE',
  rotate360: 'ARMOR INTEGRITY 100% // SCALING DEFENSE PLATES',
  takeoff: 'ENGAGING ENERGON THRUSTERS // FULL THROTTLE',
  backflip: 'AEROBATIC SOMERSAULT // GYRO MATRIX ACTIVE',
  flying: 'ALL SYSTEMS SYNCHRONIZED // STANDBY FOR REVEAL',
  exitRight: 'DISENGAGING LAUNCH MATRIX // DEPLOYING PORTFOLIO',
  reveal: 'SYSTEMS ONLINE // WELCOME TO MY PORTFOLIO',
  returnFromRight: 'COMPANION MODE ENGAGED // REPOSITIONING',
  companionIdle: 'AUTONOMOUS RECONNAISSANCE MODE ACTIVE',
};

export function RobotIntroProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>('loading');
  const [progress, setProgress] = useState(0);
  const [isAppReady, setIsAppReady] = useState(false);
  const [statusText, setStatusText] = useState(STATUS_MESSAGES.loading);
  const [hasMounted, setHasMounted] = useState(false);
  const [introCompleted, setIntroCompleted] = useState<boolean>(false);

  const mountedTimeRef = useRef(0);
  const appReadyRef = useRef(false);

  // Skip intro helper — marks intro completed in storage
  const skipIntro = useCallback(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, 'true');
      }
    } catch {}
    setIntroCompleted(true);
    setPhase('companionIdle');
    setProgress(100);
    setStatusText(STATUS_MESSAGES.companionIdle);
  }, []);

  // Replay intro helper — clears completed state and restarts from loading
  const replayIntro = useCallback(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {}
    setIntroCompleted(false);
    setProgress(0);
    setPhase('loading');
    setStatusText(STATUS_MESSAGES.loading);
  }, []);

  // Expose replay helper to window for easy manual testing in browser console
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as unknown as { __replayRobotIntro?: () => void }).__replayRobotIntro = replayIntro;
    }
  }, [replayIntro]);

  // Initial client mount check — read localStorage ONLY on the client to avoid hydration mismatch
  useEffect(() => {
    setHasMounted(true);
    mountedTimeRef.current = performance.now();

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'true') {
        setIntroCompleted(true);
        setPhase('companionIdle');
        setProgress(100);
        setStatusText(STATUS_MESSAGES.companionIdle);
        return;
      }
    } catch {}

    // Check prefers-reduced-motion: if enabled, skip cinematic intro
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      skipIntro();
      return;
    }

    let isCancelled = false;

    // Track multiple readiness criteria
    const checkReadiness = async () => {
      try {
        if (typeof document !== 'undefined' && document.fonts) {
          await document.fonts.ready;
        }

        if (typeof document !== 'undefined' && document.readyState !== 'complete') {
          await new Promise<void>((resolve) => {
            const onComplete = () => {
              window.removeEventListener('load', onComplete);
              resolve();
            };
            window.addEventListener('load', onComplete, { once: true });
            setTimeout(resolve, 1500);
          });
        }

        await new Promise((r) => requestAnimationFrame(r));

        if (!isCancelled) {
          appReadyRef.current = true;
          setIsAppReady(true);
        }
      } catch {
        if (!isCancelled) {
          appReadyRef.current = true;
          setIsAppReady(true);
        }
      }
    };

    checkReadiness();

    // Safety timeout: Never let visitor get stuck for more than 7.5 seconds
    const safetyTimer = setTimeout(() => {
      appReadyRef.current = true;
      setIsAppReady(true);
    }, 7500);

    return () => {
      isCancelled = true;
      clearTimeout(safetyTimer);
    };
  }, [skipIntro]);

  // When phase reaches companionIdle, persist completion state
  useEffect(() => {
    if (phase === 'companionIdle') {
      try {
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, 'true');
        }
      } catch {}
      setIntroCompleted(true);
    }
  }, [phase]);

  // Update status message when phase changes
  useEffect(() => {
    if (STATUS_MESSAGES[phase]) {
      setStatusText(STATUS_MESSAGES[phase]);
    }
  }, [phase]);

  // Loading progress bar simulation smoothly tracking real readiness
  useEffect(() => {
    if (phase !== 'loading' && phase !== 'arrival') {
      setProgress(100);
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      if (appReadyRef.current) {
        current += Math.random() * 15 + 10;
      } else {
        const targetMax = 88;
        if (current < targetMax) {
          current += Math.random() * 4 + 2;
        }
      }

      if (current >= 100) {
        current = 100;
        clearInterval(interval);
      }
      setProgress(Math.min(100, Math.floor(current)));
    }, 60);

    return () => clearInterval(interval);
  }, [phase]);

  // Keyboard shortcut: Escape to skip intro
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase !== 'companionIdle') {
        skipIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, skipIntro]);

  const isIntroActive = hasMounted && !introCompleted && phase !== 'companionIdle';

  return (
    <RobotIntroContext.Provider
      value={{
        phase,
        setPhase,
        progress,
        statusText,
        isAppReady,
        skipIntro,
        replayIntro,
        isIntroActive,
        hasMounted,
        introCompleted,
      }}
    >
      {children}
    </RobotIntroContext.Provider>
  );
}
