import { format } from 'date-fns';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { SectionTitle } from '@/components/portfolio/SectionTitle';
import { SynthPageShell } from '@/components/SynthPageShell';
import { getSortedPostsData } from '@/lib/posts';

export default function BlogPage() {
    const allPosts = getSortedPostsData();

    return (
        <SynthPageShell>
            <header className="mb-10 border-b border-white/10 pb-8 md:mb-12">
                <SectionTitle className="mb-3 md:mb-3" label="DISPATCH" sectionNumber={8} />
                <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                    Notes on frontend architecture, tooling, WebGL experiments, and whatever else fits the log.
                </p>
            </header>

            <div className="flex flex-col gap-5">
                {allPosts.map(({ date, excerpt, slug, title }) => (
                    <article className="portfolio-card group p-5 sm:p-6" key={slug}>
                        <Link className="block" href={`/blog/${slug}`}>
                            <time
                                className="font-mono-label mb-2 block text-xs uppercase tracking-wider text-synth-primary/80"
                                dateTime={date}
                            >
                                {format(new Date(date), 'MMMM d, yyyy')}
                            </time>
                            <h2 className="font-display mb-2 text-xl font-semibold text-white transition-colors group-hover:text-synth-primary sm:text-2xl">
                                {title}
                            </h2>
                            <p className="mb-4 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                                {excerpt}
                            </p>
                            <span className="portfolio-link font-mono-label inline-flex items-center gap-1.5 text-xs uppercase tracking-wider">
                                <span>Read entry</span>
                                <ArrowUpRight
                                    aria-hidden
                                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    strokeWidth={2}
                                />
                            </span>
                        </Link>
                    </article>
                ))}
            </div>
        </SynthPageShell>
    );
}
