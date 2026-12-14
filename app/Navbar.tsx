'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import AudioPlayer from '@/app/AudioPlayer';

type NavItem = {
    href: string;
    keyHint?: string;
    label: string;
};

const HOME_NAV_ITEMS: NavItem[] = [
    { href: '/#lab', keyHint: 'L', label: 'Lab' },
    { href: '/#projects', keyHint: 'W', label: 'Work' },
    { href: '/#experience', keyHint: 'E', label: 'Experience' },
    { href: '/arcade', keyHint: 'A', label: 'Arcade' },
    { href: '/blog', keyHint: 'B', label: 'Blog' },
];

const GLOBAL_NAV_ITEMS: NavItem[] = [
    { href: '/', keyHint: 'H', label: 'Home' },
    { href: '/#lab', keyHint: 'L', label: 'Lab' },
    { href: '/arcade', keyHint: 'A', label: 'Arcade' },
    { href: '/blog', keyHint: 'B', label: 'Blog' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';
    const navItems = isHome ? HOME_NAV_ITEMS : GLOBAL_NAV_ITEMS;

    return (
        <header className="fixed top-0 left-0 z-50 w-full bg-[#050508]/85 backdrop-blur-md border-b border-white/10">
            <AudioPlayer />

            <nav aria-label="Primary" className="w-full px-4 sm:px-6 lg:px-8">
                <div className="max-w-screen-xl mx-auto h-14 flex items-center justify-between gap-4">
                    <Link
                        className="group inline-flex items-center gap-2.5 text-white hover:text-synth-primary transition-colors shrink-0"
                        href="/"
                        onClick={() => setIsOpen(false)}
                    >
                        <span
                            aria-hidden
                            className="h-2 w-2 rounded-full bg-synth-lime shadow-[0_0_8px_rgba(184,255,0,0.7)]"
                        />
                        <span className="font-mono-label text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase">
                            Jason Seegmiller
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-1 lg:gap-2">
                        {navItems.map((item) => {
                            const isActive =
                                item.href !== '/' && !item.href.startsWith('/#') && pathname.startsWith(item.href);

                            return (
                                <Link
                                    className={`font-mono-label inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs uppercase tracking-wider transition-colors ${
                                        isActive
                                            ? 'bg-white/10 text-synth-primary'
                                            : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                                    }`}
                                    href={item.href}
                                    key={item.href + item.label}
                                >
                                    {item.keyHint ? (
                                        <span className="text-[10px] text-synth-primary/80">[{item.keyHint}]</span>
                                    ) : null}
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}

                        <Link className="btn-lime ml-3" href="/#contact">
                            Contact
                        </Link>
                    </div>

                    <button
                        aria-controls="mobile-nav-drawer"
                        aria-expanded={isOpen}
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-zinc-200 hover:border-synth-primary/40 hover:text-synth-primary transition-colors"
                        onClick={() => setIsOpen((prev) => !prev)}
                        type="button"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {isOpen ? (
                    <div
                        className="md:hidden border-t border-white/10 bg-[#050508]/98 py-4"
                        id="mobile-nav-drawer"
                    >
                        <div className="flex flex-col gap-1">
                            {navItems.map((item) => (
                                <Link
                                    className="font-mono-label flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm uppercase tracking-wider text-zinc-300 hover:bg-white/5 hover:text-synth-primary transition-colors"
                                    href={item.href}
                                    key={item.href + item.label}
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span>{item.label}</span>
                                    {item.keyHint ? (
                                        <span className="text-xs text-synth-primary/70">[{item.keyHint}]</span>
                                    ) : null}
                                </Link>
                            ))}
                            <Link
                                className="btn-lime mt-3 w-full justify-center py-3"
                                href="/#contact"
                                onClick={() => setIsOpen(false)}
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                ) : null}
            </nav>
        </header>
    );
};

export default Navbar;
