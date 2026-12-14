import { contact } from '@/lib/resume';

import { ContactForm } from './ContactForm';
import { SectionTitle } from './SectionTitle';

export function Contact() {
    return (
        <section className="portfolio-section mb-8 md:mb-12" id="contact">
            <SectionTitle label="CONTACT" sectionNumber={8} />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <p className="mb-6 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                        Want to collaborate, talk frontend architecture, or follow what&apos;s cooking in the Lab? Drop
                        a note below.
                    </p>
                    <ContactForm />
                </div>

                <div className="lg:col-span-5">
                    <div className="portfolio-card p-5 sm:p-6">
                        <p className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                            DIRECT.CHANNELS
                        </p>
                        <ul className="space-y-3 font-mono-label text-sm">
                            <li>
                                <a className="portfolio-link" href={`mailto:${contact.email}`}>
                                    {contact.email} ↗
                                </a>
                            </li>
                            <li>
                                <a
                                    className="portfolio-link"
                                    href={contact.linkedinHref}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                >
                                    {contact.linkedinLabel} ↗
                                </a>
                            </li>
                            <li>
                                <a
                                    className="portfolio-link"
                                    href={contact.githubHref}
                                    rel="noopener noreferrer"
                                    target="_blank"
                                >
                                    {contact.githubLabel} ↗
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
