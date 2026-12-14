'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

// TYPES
import type { Song } from '@/types/song';

interface AudioContextProps {
    audioRef: React.RefObject<HTMLAudioElement | null>;
    currentSong: Song;
    isPlaying: boolean;
    next: () => void;
    pause: () => void;
    play: () => void;
    prev: () => void;
}

const AudioContext = createContext<AudioContextProps | null>(null);

export const useAudio = () => {
    const context = useContext(AudioContext);

    if (!context) {
        throw new Error('useAudio must be used within an AudioProvider');
    }

    return context;
};

export const AudioProvider = ({ children, songs }: { children: React.ReactNode; songs: Song[] }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [currentSongIndex, setCurrentSongIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const currentSong = songs[currentSongIndex];

    const startPlayback = useCallback(() => {
        const audio = audioRef.current;

        if (!audio) return;

        audio.muted = false;

        if (audio.volume === 0) {
            audio.volume = 1;
        }

        const playPromise = audio.play();

        if (playPromise && typeof playPromise.then === 'function') {
            playPromise
                .then(() => {
                    setIsPlaying(true);
                })
                .catch(() => {
                    setIsPlaying(false);
                });
        } else {
            setIsPlaying(true);
        }
    }, []);

    const play = useCallback(() => {
        startPlayback();
    }, [startPlayback]);

    const pause = useCallback(() => {
        const audio = audioRef.current;

        if (audio) {
            audio.pause();
        }

        setIsPlaying(false);
    }, []);

    const next = useCallback(() => {
        setCurrentSongIndex((i) => (i + 1) % songs.length);
    }, [songs.length]);

    const prev = useCallback(() => {
        setCurrentSongIndex((i) => (i - 1 + songs.length) % songs.length);
    }, [songs.length]);

    // When switching tracks while already playing, resume playback on the new src
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio || !isPlaying) return;

        audio.load();
        const playPromise = audio.play();

        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
                setIsPlaying(false);
            });
        }
    }, [currentSong?.filePath, isPlaying]);

    useEffect(() => {
        if (!('mediaSession' in navigator) || !currentSong) return;

        navigator.mediaSession.metadata = new MediaMetadata({
            artist: '80s Synth Deck',
            title: currentSong.displayName,
        });

        navigator.mediaSession.setActionHandler('play', play);
        navigator.mediaSession.setActionHandler('pause', pause);
        navigator.mediaSession.setActionHandler('nexttrack', next);
        navigator.mediaSession.setActionHandler('previoustrack', prev);
    }, [currentSong, next, pause, play, prev]);

    return (
        <AudioContext.Provider value={{ audioRef, currentSong, isPlaying, next, pause, play, prev }}>
            {children}
            <audio onEnded={next} preload="metadata" ref={audioRef} src={currentSong?.filePath} />
        </AudioContext.Provider>
    );
};
