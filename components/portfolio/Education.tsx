import { education } from '@/lib/resume';

import { SectionTitle } from './SectionTitle';

export function Education() {
    return (
        <section className="portfolio-section mb-16 md:mb-24" id="education">
            <SectionTitle label="EDUCATION" sectionNumber={6} />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {education.map((edu) => (
                    <div className="portfolio-card p-5 sm:p-6" key={edu.school}>
                        <h3 className="font-display text-lg font-semibold text-white">{edu.degree}</h3>
                        <p className="font-mono-label mt-1 text-xs uppercase tracking-wider text-synth-primary">
                            {edu.school}
                        </p>
                        <p className="font-mono-label mt-2 text-xs text-zinc-500">
                            {edu.range}
                            {edu.location ? ` · ${edu.location}` : ''}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
