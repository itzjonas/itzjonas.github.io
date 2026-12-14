'use client';

import { ArrowUpRight, FlaskConical, Gamepad2, RotateCcw, Timer } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { labItems } from '@/lib/resume';

import { SectionTitle } from './SectionTitle';

const INITIAL_MS = 5 * 60 * 1000; // 05:00 blitz
const INCREMENT_MS = 3 * 1000; // +3s Fischer increment

function formatClock(ms: number): string {
    const clamped = Math.max(0, ms);
    const totalSeconds = Math.floor(clamped / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((clamped % 1000) / 100);

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}

function ScrambleMiniClock() {
    const [activePlayer, setActivePlayer] = useState<1 | 2 | null>(null);
    const [p1Ms, setP1Ms] = useState(INITIAL_MS);
    const [p2Ms, setP2Ms] = useState(INITIAL_MS);

    useEffect(() => {
        if (activePlayer === null) return;

        let last = performance.now();
        const id = window.setInterval(() => {
            const now = performance.now();
            const delta = now - last;
            last = now;

            if (activePlayer === 1) {
                setP1Ms((prev) => {
                    const next = Math.max(0, prev - delta);

                    if (next === 0) setActivePlayer(null);

                    return next;
                });
            } else {
                setP2Ms((prev) => {
                    const next = Math.max(0, prev - delta);

                    if (next === 0) setActivePlayer(null);

                    return next;
                });
            }
        }, 100);

        return () => window.clearInterval(id);
    }, [activePlayer]);

    const tapPlayer = (player: 1 | 2) => {
        if (activePlayer === null) {
            setActivePlayer(player === 1 ? 2 : 1);

            return;
        }

        if (activePlayer === player) {
            if (player === 1) {
                setP1Ms((prev) => prev + INCREMENT_MS);
                setActivePlayer(2);
            } else {
                setP2Ms((prev) => prev + INCREMENT_MS);
                setActivePlayer(1);
            }
        }
    };

    const resetClock = () => {
        setActivePlayer(null);
        setP1Ms(INITIAL_MS);
        setP2Ms(INITIAL_MS);
    };

    return (
        <div className="rounded-xl border border-white/10 bg-[#06060a]/90 p-3.5 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    BLITZ // 05:00 + 3s · Interactive Preview
                </span>
                <button
                    aria-label="Reset Scramble preview clock"
                    className="font-mono-label inline-flex items-center gap-1 rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] uppercase tracking-wider text-zinc-400 hover:border-white/25 hover:text-white transition-colors"
                    onClick={resetClock}
                    type="button"
                >
                    <RotateCcw aria-hidden className="h-3 w-3" />
                    <span>Reset</span>
                </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <button
                    className={`group flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors sm:p-4 ${
                        activePlayer === 1
                            ? 'border-synth-primary/70 bg-synth-primary/10 shadow-[0_0_24px_rgba(0,229,255,0.12)]'
                            : 'border-white/10 bg-[#0d0d15] hover:border-white/25'
                    }`}
                    onClick={() => tapPlayer(1)}
                    type="button"
                >
                    <div className="mb-2 flex w-full items-center justify-between">
                        <span className="font-mono-label text-[10px] uppercase tracking-widest text-zinc-400">
                            Player 01
                        </span>
                        <span
                            aria-hidden
                            className={`h-2 w-2 rounded-full ${
                                activePlayer === 1 ? 'bg-synth-primary shadow-[0_0_8px_#00e5ff]' : 'bg-zinc-700'
                            }`}
                        />
                    </div>
                    <span className="font-mono-label text-2xl font-bold tabular-nums tracking-tight text-white sm:text-3xl">
                        {formatClock(p1Ms)}
                    </span>
                    <span className="font-mono-label mt-1 text-[10px] uppercase tracking-wider text-zinc-500">
                        {activePlayer === 1 ? 'Tap to pass turn' : activePlayer === null ? 'Tap to start' : 'Waiting'}
                    </span>
                </button>

                <button
                    className={`group flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors sm:p-4 ${
                        activePlayer === 2
                            ? 'border-synth-lime/70 bg-synth-lime/10 shadow-[0_0_24px_rgba(184,255,0,0.12)]'
                            : 'border-white/10 bg-[#0d0d15] hover:border-white/25'
                    }`}
                    onClick={() => tapPlayer(2)}
                    type="button"
                >
                    <div className="mb-2 flex w-full items-center justify-between">
                        <span className="font-mono-label text-[10px] uppercase tracking-widest text-zinc-400">
                            Player 02
                        </span>
                        <span
                            aria-hidden
                            className={`h-2 w-2 rounded-full ${
                                activePlayer === 2 ? 'bg-synth-lime shadow-[0_0_8px_#b8ff00]' : 'bg-zinc-700'
                            }`}
                        />
                    </div>
                    <span className="font-mono-label text-2xl font-bold tabular-nums tracking-tight text-white sm:text-3xl">
                        {formatClock(p2Ms)}
                    </span>
                    <span className="font-mono-label mt-1 text-[10px] uppercase tracking-wider text-zinc-500">
                        {activePlayer === 2 ? 'Tap to pass turn' : activePlayer === null ? 'Tap to start' : 'Waiting'}
                    </span>
                </button>
            </div>
        </div>
    );
}

export function InTheLab() {
    const featured = labItems.find((item) => item.featured);
    const companions = labItems.filter((item) => !item.featured);

    return (
        <section className="portfolio-section mb-16 md:mb-24" id="lab">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <SectionTitle className="mb-0 md:mb-0" label="IN THE LAB" sectionNumber={1} />
                <p className="font-mono-label text-xs uppercase tracking-wider text-zinc-500">
                    Currently building &amp; experimenting
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                {featured ? (
                    <article className="portfolio-card flex flex-col justify-between gap-6 p-5 sm:p-7 lg:col-span-8">
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-synth-accent/40 bg-synth-accent/10 px-3 py-1 text-[11px] uppercase tracking-wider text-synth-accent">
                                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-synth-accent" />
                                    {featured.label}
                                </span>
                                <Timer aria-hidden className="h-5 w-5 text-zinc-500" />
                            </div>

                            <div>
                                <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                    {featured.title}
                                </h3>
                                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                                    {featured.description}
                                </p>
                            </div>
                        </div>

                        <ScrambleMiniClock />

                        <ul className="flex flex-wrap gap-2">
                            {featured.tags.map((tag) => (
                                <li
                                    className="font-mono-label rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300"
                                    key={tag}
                                >
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    </article>
                ) : null}

                <div className="flex flex-col gap-5 lg:col-span-4">
                    {companions.map((item) => {
                        const isLive = item.status === 'live';

                        return (
                            <article
                                className={`flex flex-1 flex-col justify-between gap-4 rounded-xl p-5 sm:p-6 ${
                                    isLive
                                        ? 'portfolio-card'
                                        : 'border border-dashed border-white/15 bg-[#09090f]/50'
                                }`}
                                key={item.id}
                            >
                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span
                                            className={`font-mono-label inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${
                                                isLive
                                                    ? 'border-synth-primary/40 bg-synth-primary/10 text-synth-primary'
                                                    : 'border-white/15 bg-white/5 text-zinc-400'
                                            }`}
                                        >
                                            <span
                                                aria-hidden
                                                className={`h-1.5 w-1.5 rounded-full ${
                                                    isLive ? 'bg-synth-primary' : 'bg-zinc-500'
                                                }`}
                                            />
                                            {item.label}
                                        </span>
                                        {isLive ? (
                                            <Gamepad2 aria-hidden className="h-4 w-4 text-zinc-500" />
                                        ) : (
                                            <FlaskConical aria-hidden className="h-4 w-4 text-zinc-600" />
                                        )}
                                    </div>

                                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                                    <p className="text-sm leading-relaxed text-zinc-400">{item.description}</p>
                                </div>

                                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                                    <div className="flex flex-wrap gap-1.5">
                                        {item.tags.map((tag) => (
                                            <span
                                                className="font-mono-label text-[10px] text-zinc-500"
                                                key={tag}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    {item.href ? (
                                        <Link
                                            className="portfolio-link font-mono-label inline-flex items-center gap-1 text-xs uppercase tracking-wider shrink-0"
                                            href={item.href}
                                        >
                                            <span>Launch</span>
                                            <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                                        </Link>
                                    ) : null}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
