type SectionTitleProps = {
    as?: 'h2' | 'h3';
    className?: string;
    /** Uppercase label after the number */
    label: string;
    /** e.g. 1 → // 01 */
    sectionNumber: number;
};

export function SectionTitle({ as: Tag = 'h2', className = '', label, sectionNumber }: SectionTitleProps) {
    const num = String(sectionNumber).padStart(2, '0');

    return (
        <Tag className={`mb-6 md:mb-8 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 ${className}`}>
            <span className="font-mono-label text-xs sm:text-sm text-synth-primary tracking-[0.14em] shrink-0">
                {'// '}
                {num}
            </span>
            <span className="portfolio-heading text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {label}
            </span>
        </Tag>
    );
}
