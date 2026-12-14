import Link from 'next/link';

import { contact } from '@/lib/resume';

const footerLinks = [
    { href: '/#lab', label: 'Lab' },
    { href: '/#projects', label: 'Work' },
    { href: '/#experience', label: 'Experience' },
    { href: '/#skills', label: 'Skills' },
    { href: '/arcade', label: 'Arcade' },
    { href: '/blog', label: 'Blog' },
    { href: '/#contact', label: 'Contact' },
];

export default function Footer() {
    return (
        <footer className="w-full border-t border-white/10 bg-[#050508] py-10">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-2">
                    <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-zinc-400">
                        &copy; {new Date().getFullYear()} Jason Seegmiller · Built with Next.js &amp; WebGL
                    </p>
                    <p className="font-mono-label text-[11px] text-zinc-500">
                        Press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-zinc-300">?</kbd>{' '}
                        on home for keyboard shortcuts &amp; cosmic controls.
                    </p>
                </div>

                <div className="flex flex-col gap-4 md:items-end">
                    <nav aria-label="Footer">
                        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono-label uppercase tracking-wider text-zinc-400">
                            {footerLinks.map((item) => (
                                <li key={item.href + item.label}>
                                    <Link className="hover:text-synth-primary transition-colors" href={item.href}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono-label text-zinc-500">
                        <a
                            className="hover:text-synth-lime transition-colors"
                            href={contact.githubHref}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            GitHub ↗
                        </a>
                        <a
                            className="hover:text-synth-lime transition-colors"
                            href={contact.linkedinHref}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            LinkedIn ↗
                        </a>
                        <a className="hover:text-synth-lime transition-colors" href={`mailto:${contact.email}`}>
                            Email ↗
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
