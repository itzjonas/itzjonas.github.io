'use client';

import { useEffect, useRef } from 'react';

import { useHomeCosmic } from '@/components/portfolio/HomePageShell';

const STREAK_PALETTES = [
    { glow: 'rgba(0, 229, 255, 0.8)', tail: 'rgba(0, 229, 255, 0.35)' },
    { glow: 'rgba(255, 176, 32, 0.8)', tail: 'rgba(255, 176, 32, 0.35)' },
    { glow: 'rgba(184, 255, 0, 0.7)', tail: 'rgba(184, 255, 0, 0.28)' },
    { glow: 'rgba(125, 211, 252, 0.85)', tail: 'rgba(125, 211, 252, 0.32)' },
];

function randRange(min: number, max: number): number {
    return min + Math.random() * (max - min);
}

/**
 * Randomly-angled, compositor-only (transform + opacity via WAAPI) asteroid/meteor streaks
 * behind the below-hero sections. Zero CLS, zero LCP/INP impact, respects reduced motion and Pause.
 */
export function CosmicStreaks() {
    const { paused } = useHomeCosmic();
    const containerRef = useRef<HTMLDivElement | null>(null);
    const pausedRef = useRef(paused);

    useEffect(() => {
        pausedRef.current = paused;
    }, [paused]);

    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

        if (mq.matches) return;

        let cancelled = false;
        let timerId: null | number = null;
        const activeAnims = new Set<Animation>();

        const spawnStreak = () => {
            if (cancelled) return;

            if (!pausedRef.current && !document.hidden) {
                const rect = container.getBoundingClientRect();
                const width = container.clientWidth || window.innerWidth;
                const height = container.clientHeight || window.innerHeight;
                const palette = STREAK_PALETTES[Math.floor(Math.random() * STREAK_PALETTES.length)]!;

                // Spawn within the currently visible slice of the below-hero section so streaks are always seen
                const visibleTop = Math.max(0, -rect.top);
                const visibleBottom = Math.min(height, window.innerHeight - rect.top);
                const hasVisibleSlice = visibleBottom - visibleTop > 120;

                const fromLeft = Math.random() < 0.5;
                const angleDeg = fromLeft ? randRange(-36, 36) : randRange(144, 216);
                const angleRad = (angleDeg * Math.PI) / 180;
                const tailLength = randRange(110, 230);
                const distance = Math.max(width * randRange(0.75, 1.25), 700);
                const duration = randRange(1000, 1950);

                const startX = fromLeft ? -tailLength - 40 : width + tailLength + 40;
                const startY = hasVisibleSlice
                    ? randRange(visibleTop + 24, visibleBottom - 24)
                    : randRange(height * 0.04, height * 0.86);
                const endX = startX + Math.cos(angleRad) * distance;
                const endY = startY + Math.sin(angleRad) * distance;

                const el = document.createElement('span');
                el.className = 'cosmic-streak';
                el.style.width = `${tailLength}px`;
                el.style.setProperty('--streak-glow', palette.glow);
                el.style.background = `linear-gradient(90deg, transparent 0%, ${palette.tail} 48%, rgba(255, 255, 255, 0.96) 100%)`;
                container.appendChild(el);

                const anim = el.animate(
                    [
                        {
                            opacity: 0,
                            transform: `translate3d(${startX}px, ${startY}px, 0) rotate(${angleDeg}deg) scaleX(0.55)`,
                        },
                        {
                            offset: 0.14,
                            opacity: 0.92,
                            transform: `translate3d(${startX + (endX - startX) * 0.14}px, ${startY + (endY - startY) * 0.14}px, 0) rotate(${angleDeg}deg) scaleX(1)`,
                        },
                        {
                            offset: 0.82,
                            opacity: 0.8,
                            transform: `translate3d(${startX + (endX - startX) * 0.82}px, ${startY + (endY - startY) * 0.82}px, 0) rotate(${angleDeg}deg) scaleX(1.06)`,
                        },
                        {
                            opacity: 0,
                            transform: `translate3d(${endX}px, ${endY}px, 0) rotate(${angleDeg}deg) scaleX(0.4)`,
                        },
                    ],
                    {
                        duration,
                        easing: 'linear',
                        fill: 'none',
                    },
                );

                activeAnims.add(anim);
                anim.onfinish = () => {
                    activeAnims.delete(anim);
                    el.remove();
                };
                anim.oncancel = () => {
                    activeAnims.delete(anim);
                    el.remove();
                };
            }

            timerId = window.setTimeout(spawnStreak, randRange(900, 2400));
        };

        // First streak appears right away
        timerId = window.setTimeout(spawnStreak, randRange(400, 900));

        return () => {
            cancelled = true;

            if (timerId != null) {
                window.clearTimeout(timerId);
            }

            for (const anim of activeAnims) {
                anim.cancel();
            }

            activeAnims.clear();
        };
    }, []);

    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            ref={containerRef}
        />
    );
}
