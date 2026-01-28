import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Pipeline from './components/Pipeline';
import OurStory from './components/OurStory';
import Value from './components/Value';
import Ecosystem from './components/Ecosystem';
import Sponsor from './components/Sponsor';
import Products from './components/Products';
import Footer from './components/Footer';
import MouseFollower from './components/ui/MouseFollower';
import NoiseOverlay from './components/ui/NoiseOverlay';
import ParticleBackground from './components/ui/ParticleBackground';
import { CursorProvider } from './context/CursorContext';
import Trailer from './components/Trailer';
import Marquee from './components/Marquee';
import CTASection from './components/CTASection';
import ScrollProgressBar from './components/ScrollProgressBar';
import Tools from './pages/Tools';
import Careers from './pages/Careers';
import ScrollToTop from './components/ScrollToTop';

// Home Page Component
const HomePage = () => {
    return (
        <main>
            <Hero />
            <Marquee text="EMPOWERING STUDENTS • BUILDING FUTURES • FORGING SUCCESS" speed={40} />
            <Mission />
            <Marquee text="INNOVATION • CREATIVITY • EXCELLENCE" speed={35} />
            <Products />
            <Marquee text="LEARN • CREATE • SUCCEED" speed={45} />
            <Pipeline />
            <Value />
            <Marquee text="AI-POWERED • STUDENT-FIRST • FUTURE-READY" speed={38} />
            <Sponsor />
            <Ecosystem />
            <OurStory />
            <Trailer />
            <Marquee text="YOUR SUCCESS STARTS HERE" speed={42} />
            <CTASection />
        </main>
    );
};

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
            <Router>
                <ScrollToTop />
                <ScrollProgressBar />
                <div className="bg-white min-h-screen text-navy-900 selection:bg-orange-500 selection:text-white font-sans cursor-none">
                    <MouseFollower />
                    <NoiseOverlay />
                    <ParticleBackground />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/tools" element={<Tools />} />
                        <Route path="/careers" element={<Careers />} />
                    </Routes>
                    <Footer />
                </div>
            </Router>
        </CursorProvider>
    );
}

export default App;

// test change
