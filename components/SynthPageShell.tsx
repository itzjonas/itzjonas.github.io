type SynthPageShellProps = {
    children: React.ReactNode;
    className?: string;
    innerClassName?: string;
};

/**
 * Unified kinetic dark-studio page shell for Arcade, Blog, and sub-pages.
 */
export function SynthPageShell({ children, className = '', innerClassName = '' }: SynthPageShellProps) {
    return (
        <div className={`portfolio-root text-synth-text min-h-screen ${className}`}>
            <div
                className={`portfolio-inner relative z-10 mx-auto flex w-full max-w-screen-xl flex-col px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 ${innerClassName}`}
            >
                {children}
            </div>
        </div>
    );
}
