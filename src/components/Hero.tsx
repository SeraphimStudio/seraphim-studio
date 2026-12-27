"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LATEST_RELEASE, STUDIO_TAGLINE } from "@/data/games";
import { ExternalArrow } from "./Icons";

type ElementId = "fire" | "water" | "wind" | "earth";

interface ElementConfig {
  id: ElementId;
  label: string;
  color: string;
  rgb: string;
  iconSrc: string;
  speed: number;
  phase: number;
  rxFactor: number;
  ryFactor: number;
  tilt: number;
  bobAmp: number;
  bobSpeed: number;
  reducedXMobile: number;
  reducedYMobile: number;
  reducedXDesktop: number;
  reducedYDesktop: number;
}

const DEFAULT_RGB = "153, 85, 240";

const ELEMENTS: ElementConfig[] = [
  {
    id: "fire",
    label: "Fire",
    color: "#FF7A45",
    rgb: "255, 122, 69",
    iconSrc: "/elements/fire.webp",
    speed: 0.28,
    phase: 0.2,
    rxFactor: 0.94,
    ryFactor: 0.92,
    tilt: -0.14,
    bobAmp: 5,
    bobSpeed: 1.15,
    reducedXMobile: -116,
    reducedYMobile: -20,
    reducedXDesktop: -190,
    reducedYDesktop: -24,
  },
  {
    id: "water",
    label: "Water",
    color: "#38B6FF",
    rgb: "56, 182, 255",
    iconSrc: "/elements/water.webp",
    speed: 0.23,
    phase: 1.85,
    rxFactor: 1.04,
    ryFactor: 1.05,
    tilt: 0.11,
    bobAmp: 6,
    bobSpeed: 0.95,
    reducedXMobile: -46,
    reducedYMobile: 38,
    reducedXDesktop: -76,
    reducedYDesktop: 44,
  },
  {
    id: "wind",
    label: "Wind",
    color: "#9FF0D0",
    rgb: "159, 240, 208",
    iconSrc: "/elements/wind.webp",
    speed: 0.31,
    phase: 3.45,
    rxFactor: 0.98,
    ryFactor: 0.88,
    tilt: -0.09,
    bobAmp: 5.5,
    bobSpeed: 1.3,
    reducedXMobile: 46,
    reducedYMobile: 38,
    reducedXDesktop: 76,
    reducedYDesktop: 44,
  },
  {
    id: "earth",
    label: "Earth",
    color: "#C99A5B",
    rgb: "201, 154, 91",
    iconSrc: "/elements/earth.webp",
    speed: 0.25,
    phase: 5.0,
    rxFactor: 1.06,
    ryFactor: 0.98,
    tilt: 0.15,
    bobAmp: 4.5,
    bobSpeed: 0.85,
    reducedXMobile: 116,
    reducedYMobile: -20,
    reducedXDesktop: 190,
    reducedYDesktop: -24,
  },
];

const INITIAL_TRANSFORMS: Record<ElementId, string> = {
  fire: "translate3d(calc(-50% + 96.76px), calc(-50% - 6.32px), 0) scale(0.9756)",
  water: "translate3d(calc(-50% - 34.48px), calc(-50% + 34.88px), 0) scale(1.1060)",
  wind: "translate3d(calc(-50% - 99.64px), calc(-50% - 1.56px), 0) scale(0.8850)",
  earth: "translate3d(calc(-50% + 37.04px), calc(-50% - 30.88px), 0) scale(0.7674)",
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbRefs = useRef<Record<ElementId, HTMLButtonElement | null>>({
    fire: null,
    water: null,
    wind: null,
    earth: null,
  });

  const [selectedId, setSelectedId] = useState<ElementId | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isInView, setIsInView] = useState(true);

  const selectedRef = useRef<ElementId | null>(null);
  const pausedCountRef = useRef(0);
  const isPausedRef = useRef(false);
  const orbitTimeRef = useRef(0);
  const dockBlendRef = useRef<Record<ElementId, number>>({
    fire: 0,
    water: 0,
    wind: 0,
    earth: 0,
  });

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  // Track reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Track responsive breakpoint for orbit radii (only on media query change, never in animation loop)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause rAF loop when hero is off-screen
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsInView(visible);
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Static placement for prefers-reduced-motion
  useEffect(() => {
    if (!prefersReducedMotion) return;

    ELEMENTS.forEach((el) => {
      const btn = orbRefs.current[el.id];
      if (!btn) return;
      const isSelected = selectedId === el.id;
      const x = isSelected
        ? 0
        : isDesktop
          ? el.reducedXDesktop
          : el.reducedXMobile;
      const y = isSelected
        ? 0
        : isDesktop
          ? el.reducedYDesktop
          : el.reducedYMobile;
      const scale = isSelected ? 1.18 : 1;

      btn.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) scale(${scale})`;
      btn.style.opacity = "1";
      btn.style.zIndex = isSelected ? "25" : "20";
    });
  }, [prefersReducedMotion, selectedId, isDesktop]);

  // Orbital animation loop (transform & opacity only)
  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let rafId = 0;
    let lastTime = performance.now();

    const baseRx = isDesktop ? 176 : 106;
    const baseRy = isDesktop ? 56 : 38;

    const tick = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.1);

      if (!document.hidden && !isPausedRef.current) {
        orbitTimeRef.current += dt;
      }

      const t = orbitTimeRef.current;
      const blendStep = 1 - Math.exp(-dt * 7.5);

      for (const el of ELEMENTS) {
        const btn = orbRefs.current[el.id];
        if (!btn) continue;

        const targetDock = selectedRef.current === el.id ? 1 : 0;
        const currentDock = dockBlendRef.current[el.id];
        const nextDock =
          Math.abs(targetDock - currentDock) < 0.001
            ? targetDock
            : currentDock + (targetDock - currentDock) * blendStep;
        dockBlendRef.current[el.id] = nextDock;

        const angle = t * el.speed + el.phase;
        const rx = baseRx * el.rxFactor;
        const ry = baseRy * el.ryFactor;

        // Raw elliptical point
        const ex = Math.cos(angle) * rx;
        const ey = Math.sin(angle) * ry;

        // Subtle per-orbit tilt + gentle vertical bob
        const cosT = Math.cos(el.tilt);
        const sinT = Math.sin(el.tilt);
        const bob = Math.sin(t * el.bobSpeed + el.phase * 1.3) * el.bobAmp;

        const orbitX = ex * cosT - ey * sinT;
        const orbitY = ex * sinT + ey * cosT + bob;

        const depth = Math.sin(angle); // -1 (back) to +1 (front)
        const orbitScale = 0.76 + 0.36 * ((depth + 1) / 2);
        const orbitOpacity = 0.6 + 0.4 * ((depth + 1) / 2);

        // Smoothly interpolate toward central orb (0, 0) when selected
        const smoothDock = nextDock * nextDock * (3 - 2 * nextDock);
        const x = orbitX * (1 - smoothDock);
        const y = orbitY * (1 - smoothDock);
        const scale = orbitScale * (1 - smoothDock) + 1.18 * smoothDock;
        const opacity = orbitOpacity * (1 - smoothDock) + 1.0 * smoothDock;

        btn.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${scale.toFixed(4)})`;
        btn.style.opacity = opacity.toFixed(3);
        btn.style.zIndex =
          smoothDock > 0.35 ? "25" : depth >= 0 ? "20" : "5";
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isInView, isDesktop]);

  const handleOrbPointerEnter = () => {
    pausedCountRef.current += 1;
    isPausedRef.current = true;
  };

  const handleOrbPointerLeave = () => {
    pausedCountRef.current = Math.max(0, pausedCountRef.current - 1);
    isPausedRef.current = pausedCountRef.current > 0;
  };

  const handleOrbFocus = () => {
    pausedCountRef.current += 1;
    isPausedRef.current = true;
  };

  const handleOrbBlur = () => {
    pausedCountRef.current = Math.max(0, pausedCountRef.current - 1);
    isPausedRef.current = pausedCountRef.current > 0;
  };

  const toggleElement = (id: ElementId) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const selectedElement = selectedId
    ? ELEMENTS.find((e) => e.id === selectedId) ?? null
    : null;
  const activeColor = selectedElement ? selectedElement.color : "#9955F0";
  const activeRgb = selectedElement ? selectedElement.rgb : DEFAULT_RGB;

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-x-clip pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      {/* Background Ambient Glows (GPU opacity crossfade) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[38%] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-700 sm:h-[620px] sm:w-[620px]"
          style={{
            background: `radial-gradient(circle, rgba(${DEFAULT_RGB}, 0.22) 0%, rgba(48, 80, 232, 0.1) 45%, transparent 72%)`,
            opacity: selectedId === null ? 1 : 0,
          }}
        />
        {ELEMENTS.map((el) => (
          <div
            key={el.id}
            className="absolute left-1/2 top-[38%] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-700 sm:h-[620px] sm:w-[620px]"
            style={{
              background: `radial-gradient(circle, rgba(${el.rgb}, 0.26) 0%, rgba(${el.rgb}, 0.08) 45%, transparent 72%)`,
              opacity: selectedId === el.id ? 1 : 0,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        {/* Studio Emblem (transparent, no lettering) */}
        <div className="relative flex justify-center">
          <Image
            src="/seraphim-emblem.png"
            alt="Seraphim Studio emblem"
            width={750}
            height={714}
            priority
            className="h-auto w-[200px] select-none object-contain sm:w-[300px]"
            style={{
              filter: `drop-shadow(0 0 24px rgba(${activeRgb}, 0.28))`,
              transition: "filter 500ms ease",
            }}
          />
        </div>

        {/* Continuous thin glowing beam dropping from emblem through headline into central orb */}
        <div className="relative flex w-full flex-col items-center">
          {/* Upper beam bridge behind h1 */}
          <div
            aria-hidden="true"
            className="pointer-events-none flex flex-col items-center"
          >
            <div
              className="h-6 w-[2px] transition-colors duration-500 sm:h-8"
              style={{
                background: `linear-gradient(to bottom, rgba(${activeRgb}, 0.15), ${activeColor})`,
                boxShadow: `0 0 12px rgba(${activeRgb}, 0.75)`,
              }}
            />
          </div>

          {/* Studio Tagline (h1 in Cinzel) */}
          <h1 className="relative z-10 font-heading text-2xl font-bold tracking-wide text-foreground sm:text-4xl lg:text-5xl">
            {STUDIO_TAGLINE}
          </h1>

          {/* Lower beam segment dropping directly into the central orb */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative mt-2 flex flex-col items-center"
          >
            <div
              className="h-14 w-[2px] transition-all duration-500 sm:h-20"
              style={{
                background: `linear-gradient(to bottom, rgba(${activeRgb}, 0.35), ${activeColor})`,
                boxShadow: `0 0 14px rgba(${activeRgb}, 0.9), 0 0 28px rgba(${activeRgb}, 0.45)`,
              }}
            />
          </div>

          {/* Central Orb & Orbiting Element Orbs Arena */}
          <div
            className="relative -mt-3 h-[196px] w-full max-w-[328px] sm:h-[228px] sm:max-w-[560px]"
            role="group"
            aria-label="OrbBinder element selector"
          >
            {/* Central Orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-500 sm:h-28 sm:w-28"
              style={{
                background: `radial-gradient(circle at 38% 35%, rgba(255,255,255,0.42) 0%, rgba(${activeRgb}, 0.78) 38%, rgba(${activeRgb}, 0.22) 72%, rgba(4, 6, 58, 0.9) 100%)`,
                border: `1.5px solid rgba(${activeRgb}, 0.85)`,
                boxShadow: `0 0 32px rgba(${activeRgb}, 0.6), inset 0 0 20px rgba(${activeRgb}, 0.55)`,
              }}
            >
              <div
                className="h-14 w-14 rounded-full transition-all duration-500 sm:h-16 sm:w-16"
                style={{
                  background: `radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(${activeRgb}, 0.45) 55%, transparent 100%)`,
                }}
              />
            </div>

            {/* Four Orbiting Element Orbs */}
            {ELEMENTS.map((el) => {
              const isSelected = selectedId === el.id;
              return (
                <button
                  key={el.id}
                  ref={(node) => {
                    orbRefs.current[el.id] = node;
                  }}
                  type="button"
                  aria-label={
                    isSelected
                      ? `${el.label} element selected, activate to return to default`
                      : `Bind ${el.label} element`
                  }
                  aria-pressed={isSelected}
                  onClick={() => toggleElement(el.id)}
                  onMouseEnter={handleOrbPointerEnter}
                  onMouseLeave={handleOrbPointerLeave}
                  onFocus={handleOrbFocus}
                  onBlur={handleOrbBlur}
                  className="absolute left-1/2 top-1/2 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border transition-[border-color,box-shadow,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta sm:h-14 sm:w-14"
                  style={{
                    transform: INITIAL_TRANSFORMS[el.id],
                    borderColor: isSelected
                      ? el.color
                      : `rgba(${el.rgb}, 0.55)`,
                    background: isSelected
                      ? `radial-gradient(circle, rgba(${el.rgb}, 0.35) 0%, rgba(4, 6, 58, 0.85) 85%)`
                      : `radial-gradient(circle, rgba(${el.rgb}, 0.2) 0%, rgba(4, 6, 58, 0.88) 85%)`,
                    boxShadow: isSelected
                      ? `0 0 24px rgba(${el.rgb}, 0.8)`
                      : `0 0 14px rgba(${el.rgb}, 0.4)`,
                  }}
                >
                  <Image
                    src={el.iconSrc}
                    alt=""
                    width={64}
                    height={64}
                    className="pointer-events-none h-9 w-9 select-none object-contain sm:h-11 sm:w-11"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Latest Release: OrbBinder */}
        <div className="mt-2 flex max-w-2xl flex-col items-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-muted sm:text-sm">
            Latest release
          </span>

          <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-wide text-foreground sm:text-5xl">
            {LATEST_RELEASE.title}
          </h2>

          <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg">
            {LATEST_RELEASE.pitch}
          </p>

          <div className="mt-7">
            <a
              href={LATEST_RELEASE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-gold bg-gold px-6 py-3 text-base font-semibold text-background transition-all hover:bg-gold/90 hover:shadow-[0_0_24px_rgba(239,192,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Play OrbBinder (opens in new tab)"
            >
              <span>Play OrbBinder</span>
              <ExternalArrow className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
