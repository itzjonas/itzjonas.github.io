import Image from 'next/image';

import { certifications } from '@/lib/resume';

import { SectionTitle } from './SectionTitle';

export function Certifications() {
    return (
        <section className="portfolio-section mb-16 md:mb-24" id="certifications">
            <SectionTitle label="CERTIFICATIONS" sectionNumber={7} />
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certifications.map((c) => {
                    const meta = `${c.issuer} · ${c.pending ? 'Planned' : c.issued}`;
                    const showImage = Boolean(c.imageSrc);
                    const showPendingPlaceholder = Boolean(c.pending && !c.imageSrc);

                    const imageBlock =
                        showImage || showPendingPlaceholder ? (
                            <div className="relative h-40 w-full overflow-hidden border-b border-white/10 bg-[#08080e]">
                                {showImage ? (
                                    <Image
                                        alt={c.imageAlt ?? c.name}
                                        className="object-contain object-top"
                                        fill
                                        sizes="(max-width: 640px) 100vw, 320px"
                                        src={c.imageSrc!}
                                        unoptimized
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center px-3 text-center text-[10px] font-mono-label uppercase tracking-[0.15em] text-zinc-500">
                                        Planned
                                    </div>
                                )}
                            </div>
                        ) : null;

                    const cardClass = `portfolio-card flex h-full flex-col overflow-hidden text-sm ${c.pending ? 'opacity-70' : ''}`;

                    if (c.href && !c.pending) {
                        return (
                            <li className={cardClass} key={c.id ?? c.name}>
                                <a
                                    className="group flex flex-1 flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-synth-primary/50"
                                    href={c.href}
                                    rel="noreferrer"
                                    target="_blank"
                                >
                                    {imageBlock}
                                    <div className="flex flex-col gap-1 px-4 py-3.5">
                                        <span className="font-medium text-white transition-colors group-hover:text-synth-primary">
                                            {c.name}
                                        </span>
                                        <span className="text-xs font-mono-label text-zinc-500">{meta}</span>
                                    </div>
                                </a>
                            </li>
                        );
                    }

                    return (
                        <li className={cardClass} key={c.id ?? c.name}>
                            {imageBlock}
                            <div className="flex flex-col gap-1 px-4 py-3.5">
                                <span className="font-medium text-zinc-200">{c.name}</span>
                                <span className="text-xs font-mono-label text-zinc-500">{meta}</span>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
