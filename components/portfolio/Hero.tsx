'use client';

import { ArrowRight, Pause, Play, Shuffle, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { CosmicHeroScene } from '@/components/portfolio/CosmicHeroScene';
import { useHomeCosmic } from '@/components/portfolio/HomePageShell';
import { COSMIC_MODES } from '@/lib/cosmic-formations';
import { contact, profile } from '@/lib/resume';

export function Hero() {
    const { mode, paused, setMode, shuffleMode, togglePaused } = useHomeCosmic();

    return (
        <section
            className="portfolio-section relative w-full overflow-hidden border-b border-white/10 bg-[#050508]"
            id="hero"
        >
            {/* Hero-focused 3D GPU Cosmic Particle Canvas */}
            <CosmicHeroScene mode={mode} paused={paused} />

            {/* Subtle readability vignettes for mobile & desktop contrast */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050508]/60 via-transparent to-[#050508]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden lg:block bg-gradient-to-r from-[#050508]/90 via-[#050508]/45 to-transparent"
            />

            <div className="relative z-10 mx-auto flex min-h-[calc(100svh-96px)] w-full max-w-screen-xl flex-col justify-between px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-10 lg:pt-20">
                {/* Main Hero Content */}
                <div className="my-auto grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7 flex flex-col items-start gap-6">
                        {/* Avatar + Live Status Pill */}
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/20 bg-zinc-900 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                                <Image
                                    alt="Jason Seegmiller"
                                    className="object-cover"
                                    fill
                                    priority
                                    sizes="48px"
                                    src="/profile.jpeg"
                                />
                            </div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0a12]/80 px-3 py-1.5 backdrop-blur-md">
                                <span
                                    aria-hidden
                                    className="h-2 w-2 rounded-full bg-synth-lime shadow-[0_0_8px_rgba(184,255,0,0.8)]"
                                />
                                <span className="font-mono-label text-[11px] uppercase tracking-wider text-zinc-200">
                                    {profile.title} · {profile.company}
                                </span>
                            </div>
                        </div>

                        {/* Display Headline */}
                        <div>
                            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.04]">
                                {profile.heroLine1}{' '}
                                <span className="text-gradient-hero">{profile.heroLine2}</span>
                            </h1>
                            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                                {profile.tagline}
                            </p>
                            <p className="font-mono-label mt-2 text-xs uppercase tracking-widest text-zinc-500">
                                {profile.location} · React · Next.js · TypeScript · WebGL
                            </p>
                        </div>

                        {/* Primary Actions */}
                        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                            <Link className="btn-lime w-full sm:w-auto py-3 px-5" href="/#lab">
                                <span>Explore the Lab</span>
                                <ArrowRight aria-hidden className="h-4 w-4" />
                            </Link>
                            <Link className="btn-ghost w-full sm:w-auto py-3 px-5" href="/#contact">
                                Get in touch
                            </Link>
                            <a
                                className="font-mono-label inline-flex items-center justify-center px-3 py-2 text-xs uppercase tracking-wider text-zinc-400 hover:text-synth-primary transition-colors"
                                href={`mailto:${contact.email}?subject=Hello`}
                            >
                                {contact.email}
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Interactive Cosmic Mode Switcher HUD (Mobile-first) */}
                <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div
                        aria-label="Cosmic particle formations"
                        className="flex flex-wrap items-center gap-1.5"
                        role="group"
                    >
                        {COSMIC_MODES.map((item) => {
                            const active = item.id === mode;

                            return (
                                <button
                                    aria-pressed={active}
                                    className={`font-mono-label inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] uppercase tracking-wider transition-colors ${
                                        active
                                            ? 'border-synth-primary/60 bg-synth-primary/15 text-white shadow-[0_0_16px_rgba(0,229,255,0.18)]'
                                            : 'border-white/10 bg-[#0a0a12]/70 text-zinc-400 hover:border-white/25 hover:text-white'
                                    }`}
                                    key={item.id}
                                    onClick={() => setMode(item.id)}
                                    type="button"
                                >
                                    <span className={active ? 'text-synth-primary' : 'text-zinc-600'}>
                                        [{item.keyHint}]
                                    </span>
                                    <span>{item.label}</span>
                                </button>
                            );
                        })}

                        <button
                            aria-label="Shuffle cosmic formation"
                            className="font-mono-label inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/10 bg-[#0a0a12]/70 px-2.5 py-1.5 text-[11px] uppercase tracking-wider text-zinc-400 hover:border-synth-lime/50 hover:text-synth-lime transition-colors"
                            onClick={shuffleMode}
                            title="Shuffle cosmic formation (R)"
                            type="button"
                        >
                            <Shuffle aria-hidden className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Shuffle</span>
                        </button>

                        <button
                            aria-label={paused ? 'Play cosmic animation' : 'Pause cosmic animation'}
                            className="font-mono-label inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/10 bg-[#0a0a12]/70 px-2.5 py-1.5 text-[11px] uppercase tracking-wider text-zinc-400 hover:border-white/30 hover:text-white transition-colors"
                            onClick={togglePaused}
                            type="button"
                        >
                            {paused ? (
                                <>
                                    <Play aria-hidden className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">Play</span>
                                </>
                            ) : (
                                <>
                                    <Pause aria-hidden className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">Pause</span>
                                </>
                            )}
                        </button>
                    </div>

                    <p className="font-mono-label inline-flex items-center gap-2 text-[11px] text-zinc-500">
                        <Sparkles aria-hidden className="h-3.5 w-3.5 text-synth-primary/80 shrink-0" />
                        <span>Move pointer across the cosmos to warp particles</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
