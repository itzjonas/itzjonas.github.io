import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import Link from 'next/link';

import { SectionTitle } from '@/components/portfolio/SectionTitle';
import { SynthPageShell } from '@/components/SynthPageShell';

const GAMES = [
    {
        badge: 'THREE.JS · 3D',
        description: 'Blast vector asteroids and survive in 3D space with responsive keyboard controls.',
        link: '/arcade/asteroids',
        title: 'Retro Asteroids',
    },
    {
        badge: 'CANVAS · SHOOTER',
        description: 'Defend Earth from escalating waves of classic alien invaders.',
        link: '/arcade/space-invaders',
        title: 'Space Invaders Remastered',
    },
    {
        badge: 'MAZE · AI GHOSTS',
        description: 'Gobble pellets, grab power orbs, and outmaneuver chasing ghosts.',
        link: '/arcade/pac-man',
        title: 'Pac-Man Turbo',
    },
    {
        badge: 'PUZZLE · SPEED RAMP',
        description: 'Stack neon tetrominoes, clear lines, and keep pace with the speed curve.',
        link: '/arcade/tetris',
        title: 'Neon Tetris Matrix',
    },
];

export default function ArcadePage() {
    return (
        <SynthPageShell>
            <header className="mb-10 border-b border-white/10 pb-8 md:mb-12">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-synth-primary/30 bg-synth-primary/10 px-3 py-1 font-mono-label text-[11px] uppercase tracking-wider text-synth-primary">
                    <Gamepad2 aria-hidden className="h-3.5 w-3.5" />
                    <span>Browser-Native Experiments</span>
                </div>
                <SectionTitle className="mb-3 md:mb-3" label="ARCADE" sectionNumber={9} />
                <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                    Playable WebGL and HTML5 Canvas arcade builds. Pick a cabinet below to launch directly in the
                    viewport.
                </p>
            </header>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
                {GAMES.map((game, index) => (
                    <article
                        className="portfolio-card group flex flex-col justify-between p-5 sm:p-6"
                        key={game.link}
                    >
                        <div>
                            <div className="mb-3 flex items-center justify-between gap-2">
                                <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-synth-lime">
                                    CAB_{String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="font-mono-label rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
                                    {game.badge}
                                </span>
                            </div>
                            <h2 className="font-display mb-2 text-xl font-semibold text-white transition-colors group-hover:text-synth-primary">
                                {game.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-zinc-400">{game.description}</p>
                        </div>

                        <div className="mt-6 border-t border-white/10 pt-4">
                            <Link
                                className="portfolio-link font-mono-label inline-flex items-center gap-1.5 text-xs uppercase tracking-wider"
                                href={game.link}
                            >
                                <span>Launch cabinet</span>
                                <ArrowUpRight
                                    aria-hidden
                                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    strokeWidth={2}
                                />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </SynthPageShell>
    );
}
