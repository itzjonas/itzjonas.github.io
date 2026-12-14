import {
    About,
    Certifications,
    Contact,
    CosmicStreaks,
    Education,
    Experience,
    Hero,
    InTheLab,
    Projects,
    Skills,
} from '@/components/portfolio/home';
import { HomePageShell } from '@/components/portfolio/HomePageShell';

export default function Home() {
    return (
        <HomePageShell>
            <Hero />
            <div className="relative overflow-hidden">
                <CosmicStreaks />
                <div className="relative z-10 mx-auto w-full max-w-screen-xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                    <InTheLab />
                    <Projects />
                    <Experience />
                    <Skills />
                    <About />
                    <Education />
                    <Certifications />
                    <Contact />
                </div>
            </div>
        </HomePageShell>
    );
}
