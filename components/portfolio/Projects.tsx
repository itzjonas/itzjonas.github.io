import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

import { projects } from '@/lib/resume';

import { SectionTitle } from './SectionTitle';

export function Projects() {
    return (
        <section className="portfolio-section mb-16 md:mb-24" id="projects">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <SectionTitle className="mb-0 md:mb-0" label="SELECTED WORK" sectionNumber={2} />
                <p className="font-mono-label text-xs uppercase tracking-wider text-zinc-500">
                    Production systems at scale
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {projects.map((project, index) => (
                    <article
                        className="portfolio-card group flex flex-col overflow-hidden"
                        key={project.id}
                    >
                        <a
                            className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#09090f]"
                            href={project.href}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            <Image
                                alt={project.imageAlt}
                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                src={project.imageSrc}
                            />
                        </a>
                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                            <p className="font-mono-label mb-2 text-[11px] uppercase tracking-[0.18em] text-synth-primary/90">
                                MODULE_{String(index + 1).padStart(2, '0')}
                            </p>
                            <h3 className="font-display mb-2 text-xl font-semibold text-white">{project.title}</h3>
                            <p className="flex-1 text-sm leading-relaxed text-zinc-400">{project.description}</p>
                            <a
                                className="portfolio-link font-mono-label mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider"
                                href={project.href}
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                <span>View project</span>
                                <ArrowUpRight
                                    aria-hidden
                                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    strokeWidth={2}
                                />
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
