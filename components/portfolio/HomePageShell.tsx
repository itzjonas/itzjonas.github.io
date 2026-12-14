'use client';

import { useRouter } from 'next/navigation';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { COSMIC_MODES, type CosmicMode } from '@/lib/cosmic-formations';

type HomeCosmicContextValue = {
    mode: CosmicMode;
    paused: boolean;
    setMode: (mode: CosmicMode) => void;
    shuffleMode: () => void;
    togglePaused: () => void;
};

const HomeCosmicContext = createContext<HomeCosmicContextValue>({
    mode: 'milky-way',
    paused: false,
    setMode: () => {},
    shuffleMode: () => {},
    togglePaused: () => {},
});

export function useHomeCosmic(): HomeCosmicContextValue {
    return useContext(HomeCosmicContext);
}

function shouldIgnoreShortcutTarget(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) {
        return false;
    }

    const tag = target.tagName;

    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return true;
    }

    return target.isContentEditable;
}

export function HomePageShell({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [mode, setMode] = useState<CosmicMode>('milky-way');
    const [paused, setPaused] = useState(false);
    const [helpOpen, setHelpOpen] = useState(false);

    // Randomize initial cosmic formation on client mount (avoids SSR hydration mismatch)
    useEffect(() => {
        const picked = COSMIC_MODES[Math.floor(Math.random() * COSMIC_MODES.length)]!.id;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only random initial scene selection
        setMode(picked);
    }, []);

    const shuffleMode = useCallback(() => {
        setMode((prev) => {
            const others = COSMIC_MODES.filter((m) => m.id !== prev);

            return others[Math.floor(Math.random() * others.length)]!.id;
        });
    }, []);

    const togglePaused = useCallback(() => {
        setPaused((prev) => !prev);
    }, []);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (shouldIgnoreShortcutTarget(e.target)) return;

            if (e.metaKey || e.ctrlKey || e.altKey) return;

            if (e.key === 'Escape') {
                setHelpOpen(false);

                return;
            }

            if (e.key === '?') {
                e.preventDefault();
                setHelpOpen((o) => !o);

                return;
            }

            if (e.key === '1') {
                e.preventDefault();
                setMode('milky-way');

                return;
            }

            if (e.key === '2') {
                e.preventDefault();
                setMode('solar-system');

                return;
            }

            if (e.key === '3') {
                e.preventDefault();
                setMode('quasar');

                return;
            }

            if (e.key === 'r' || e.key === 'R') {
                e.preventDefault();
                shuffleMode();

                return;
            }

            if (e.key === 'l' || e.key === 'L') {
                e.preventDefault();
                document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

                return;
            }

            if (e.key === 'w' || e.key === 'W') {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

                return;
            }

            if (e.key === 'e' || e.key === 'E') {
                e.preventDefault();
                document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

                return;
            }

            if (e.key === 'a' || e.key === 'A') {
                e.preventDefault();
                router.push('/arcade');

                return;
            }

            if (e.key === 'b' || e.key === 'B') {
                e.preventDefault();
                router.push('/blog');
            }
        };

        window.addEventListener('keydown', onKeyDown);

        return () => window.removeEventListener('keydown', onKeyDown);
    }, [router, shuffleMode]);

    const ctx = useMemo(
        () => ({ mode, paused, setMode, shuffleMode, togglePaused }),
        [mode, paused, shuffleMode, togglePaused],
    );

    return (
        <HomeCosmicContext.Provider value={ctx}>
            <div className="portfolio-root text-synth-text relative">
                <div className="portfolio-inner relative z-10 w-full">{children}</div>

                <button
                    aria-expanded={helpOpen}
                    className="font-mono-label fixed bottom-5 right-5 z-[60] hidden sm:inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#050508]/85 px-3 py-2 text-[11px] uppercase tracking-wider text-zinc-300 shadow-lg backdrop-blur-md hover:border-synth-primary/50 hover:text-synth-primary transition-colors"
                    onClick={() => setHelpOpen((o) => !o)}
                    type="button"
                >
                    <span className="text-synth-primary">[?]</span>
                    <span>Keys</span>
                </button>

                {helpOpen ? (
                    <div
                        aria-label="Keyboard shortcuts"
                        aria-modal="true"
                        className="fixed bottom-16 right-5 z-[60] w-72 rounded-xl border border-white/15 bg-[#09090f]/95 p-4 font-mono-label text-xs text-zinc-200 shadow-2xl backdrop-blur-md"
                        role="dialog"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <p className="text-xs font-semibold uppercase tracking-widest text-synth-primary">
                                Keyboard Shortcuts
                            </p>
                            <button
                                aria-label="Close shortcuts"
                                className="text-zinc-500 hover:text-white"
                                onClick={() => setHelpOpen(false)}
                                type="button"
                            >
                                [ESC]
                            </button>
                        </div>
                        <ul className="space-y-2 text-zinc-400 [&_kbd]:rounded [&_kbd]:border [&_kbd]:border-white/15 [&_kbd]:bg-white/5 [&_kbd]:px-1.5 [&_kbd]:py-0.5 [&_kbd]:text-zinc-200">
                            <li className="flex justify-between">
                                <span>Cosmos: Milky Way / Solar / Quasar</span>
                                <span>
                                    <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>
                                </span>
                            </li>
                            <li className="flex justify-between">
                                <span>Shuffle cosmic scene</span>
                                <kbd>R</kbd>
                            </li>
                            <li className="flex justify-between">
                                <span>Jump to Lab / Work / Exp</span>
                                <span>
                                    <kbd>L</kbd> <kbd>W</kbd> <kbd>E</kbd>
                                </span>
                            </li>
                            <li className="flex justify-between">
                                <span>Open Arcade / Blog</span>
                                <span>
                                    <kbd>A</kbd> <kbd>B</kbd>
                                </span>
                            </li>
                        </ul>
                    </div>
                ) : null}
            </div>
        </HomeCosmicContext.Provider>
    );
}
