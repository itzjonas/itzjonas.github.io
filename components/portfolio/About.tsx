import { profile } from '@/lib/resume';

import { SectionTitle } from './SectionTitle';

export function About() {
    return (
        <section className="portfolio-section mb-16 md:mb-24" id="about">
            <SectionTitle label="ABOUT" sectionNumber={5} />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <blockquote className="quote-glow rounded-xl p-6 sm:p-7 lg:col-span-5 flex items-center">
                    <p className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                        {profile.tagline}
                    </p>
                </blockquote>
                <div className="space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base lg:col-span-7">
                    {profile.about.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>
            </div>
        </section>
    );
}
