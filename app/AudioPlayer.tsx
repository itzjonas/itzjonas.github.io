'use client';

import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useAudio } from '@/providers/AudioProvider';

const buttonClass =
    'p-1.5 text-zinc-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-synth-primary/60 rounded';

/** Avoids hydration mismatches when browser extensions (e.g. Dark Reader) inject SVG attributes before React hydrates. */
const AudioPlayer = () => {
    const [mounted, setMounted] = useState(false);
    const { currentSong, isPlaying, next, pause, play, prev } = useAudio();

    useEffect(() => {
        // After hydration, first paint matches SSR; then reveal client-only UI (extensions can mutate SVG).
        // eslint-disable-next-line react-hooks/set-state-in-effect -- mount gate; useSyncExternalStore would mismatch hydration
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div
                aria-hidden
                className="w-full bg-[#050508] border-b border-white/10 min-h-[38px] flex items-center justify-center"
            />
        );
    }

    return (
        <div className="w-full bg-[#050508]/95 text-zinc-200 py-1.5 flex justify-center items-center border-b border-white/10">
            <div className="flex items-center max-w-screen-xl w-full px-4 sm:px-6 lg:px-8 gap-3">
                <div className="flex items-center gap-1 shrink-0">
                    <span
                        aria-hidden
                        className={`mr-1.5 h-1.5 w-1.5 rounded-full transition-colors ${
                            isPlaying ? 'bg-synth-lime shadow-[0_0_8px_rgba(184,255,0,0.8)]' : 'bg-zinc-600'
                        }`}
                    />
                    <button
                        aria-label="Previous track"
                        className={buttonClass}
                        onClick={prev}
                        type="button"
                    >
                        <SkipBack className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                    <button
                        aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                        className={`${buttonClass} ${isPlaying ? 'text-synth-lime' : 'text-white'}`}
                        onClick={isPlaying ? pause : play}
                        type="button"
                    >
                        {isPlaying ? (
                            <Pause className="w-3.5 h-3.5" strokeWidth={1.75} />
                        ) : (
                            <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={1.75} />
                        )}
                    </button>
                    <button
                        aria-label="Next track"
                        className={buttonClass}
                        onClick={next}
                        type="button"
                    >
                        <SkipForward className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                </div>

                <span aria-hidden className="h-3.5 w-px bg-white/15 shrink-0" />

                <div className="flex-1 min-w-0 overflow-hidden">
                    <p
                        className={`font-mono-label text-[11px] tracking-wide whitespace-nowrap ${
                            isPlaying ? 'text-synth-primary animate-marquee-safe' : 'text-zinc-500 truncate'
                        }`}
                    >
                        {isPlaying
                            ? `NOW PLAYING // ${currentSong?.displayName}`
                            : 'AUDIO.DECK // Press play for 80s synth soundtrack'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AudioPlayer;
