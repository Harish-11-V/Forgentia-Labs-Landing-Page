import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Pipeline from './components/Pipeline';
import OurStory from './components/OurStory';
import Value from './components/Value';
import Ecosystem from './components/Ecosystem';
import Sponsor from './components/Sponsor';
import Footer from './components/Footer';
import MouseFollower from './components/ui/MouseFollower';
import NoiseOverlay from './components/ui/NoiseOverlay';
import ParticleBackground from './components/ui/ParticleBackground';
import { CursorProvider } from './context/CursorContext';
import Trailer from './components/Trailer';

function App() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <CursorProvider>
            <div className="bg-white min-h-screen text-navy-900 selection:bg-orange-500 selection:text-white font-sans cursor-none">
                <MouseFollower />
                <NoiseOverlay />
                <ParticleBackground />
                <Navbar />
                <main>
                    <Hero />
                    <Trailer />
                    <Mission />
                    <Pipeline />
                    <Value />
                    <Sponsor />
                    <Ecosystem />
                    <OurStory />
                </main>
                <Footer />
            </div>
        </CursorProvider>
    );
}

export default App;
