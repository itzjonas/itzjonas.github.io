// TYPES
import type { Metadata } from 'next';

import { Inter, JetBrains_Mono, Press_Start_2P, Space_Grotesk } from 'next/font/google';

import type { Song } from '@/types/song';

import NavBar from '@/app/Navbar';

// STYLES
import './globals.css';

import KonamiWrapper from '@/components/KonamiWrapper';

import Footer from './Footer';

const pressStart2P = Press_Start_2P({
    subsets: ['latin'],
    variable: '--font-press-start-2p',
    weight: '400',
});

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    weight: ['400', '500', '600', '700', '800'],
});

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-space-grotesk',
    weight: ['500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains-mono',
    weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
    description:
        'Jason Seegmiller, Senior Software Engineer, Frontend at BambooHR. React, TypeScript, Next.js, frontend architecture, and interactive WebGL builds.',
    title: 'Jason Seegmiller | Senior Software Engineer, Frontend',
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const initialSongs: Song[] = [
        {
            displayName: 'Never Gonna Give You Up',
            filePath: '/audio/nggyu.mp3',
        },
        {
            displayName: 'Sweet Dreams',
            filePath: '/audio/sd.mp3',
        },
        {
            displayName: 'Don\'t Stop Believin\'',
            filePath: '/audio/dsb.mp3',
        },
        {
            displayName: 'Material Girl',
            filePath: '/audio/mg.mp3',
        },
        {
            displayName: 'Girls Just Wanna Have Fun',
            filePath: '/audio/gjwhf.mp3',
        },
        {
            displayName: 'Under Pressure',
            filePath: '/audio/up.mp3',
        },
    ];

    const fontVariables = `${pressStart2P.variable} ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`;

    return (
        <html className="dark scroll-smooth" lang="en" suppressHydrationWarning>
            <body className={`${fontVariables} antialiased bg-[#050508] text-[#f4f4f8]`} suppressHydrationWarning>
                <KonamiWrapper initialSongs={initialSongs}>
                    <NavBar />
                    <div className="min-h-screen w-full overflow-x-clip">
                        <main className="w-full max-w-none">{children}</main>
                    </div>
                </KonamiWrapper>
                <Footer />
            </body>
        </html>
    );
}
