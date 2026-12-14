import { experience } from '@/lib/resume';

import { SectionTitle } from './SectionTitle';

export function Experience() {
    return (
        <section className="portfolio-section mb-16 md:mb-24" id="experience">
            <SectionTitle label="EXPERIENCE" sectionNumber={3} />
            <div className="relative">
                <div
                    aria-hidden
                    className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-synth-lime via-synth-primary/60 to-white/10 md:left-[9px]"
                />
                <ul className="flex flex-col gap-5">
                    {experience.map((job, idx) => (
                        <li className="relative pl-7 md:pl-10" key={job.id}>
                            <span
                                aria-hidden
                                className={`absolute left-0 top-6 h-[15px] w-[15px] rounded-full border-2 bg-[#050508] md:h-[19px] md:w-[19px] ${
                                    idx === 0
                                        ? 'border-synth-lime shadow-[0_0_10px_rgba(184,255,0,0.6)]'
                                        : 'border-synth-primary/70'
                                }`}
                            />
                            <article className="portfolio-card p-5 sm:p-6">
                                <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                                    <div>
                                        <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                                            {job.role}
                                        </h3>
                                        <p className="font-mono-label text-xs uppercase tracking-wider text-synth-primary mt-0.5">
                                            {job.company}
                                        </p>
                                    </div>
                                    <p className="font-mono-label text-xs text-zinc-500">
                                        {job.range}
                                        {job.location ? ` · ${job.location}` : ''}
                                    </p>
                                </div>
                                <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-400 marker:text-synth-primary/60 sm:text-[15px]">
                                    {job.highlights.map((line, i) => (
                                        <li key={i}>{line}</li>
                                    ))}
                                </ul>
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
