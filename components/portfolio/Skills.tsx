import { Code2, Server, Sparkles, Wrench } from 'lucide-react';

import { skillGroups } from '@/lib/resume';

import { SectionTitle } from './SectionTitle';

const iconFor = (title: string) => {
    if (title.includes('AI')) return Sparkles;
    if (title.includes('Backend')) return Server;
    if (title.includes('DevOps') || title.includes('Quality')) return Wrench;

    return Code2;
};

export function Skills() {
    return (
        <section className="portfolio-section mb-16 md:mb-24" id="skills">
            <SectionTitle label="SKILLS & TOOLING" sectionNumber={4} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {skillGroups.map((group) => {
                    const Icon = iconFor(group.title);

                    return (
                        <div className="portfolio-card portfolio-card--dark p-5" key={group.title}>
                            <div className="mb-4 flex items-center gap-2.5 border-b border-white/10 pb-3">
                                <span className="text-synth-primary shrink-0">
                                    <Icon aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                                </span>
                                <h3 className="font-mono-label text-xs font-semibold uppercase tracking-widest text-white">
                                    {group.title}
                                </h3>
                            </div>
                            <ul className="flex flex-wrap gap-1.5">
                                {group.skills.map((skill) => (
                                    <li key={skill}>
                                        <span className="font-mono-label inline-block rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-zinc-300">
                                            {skill}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
