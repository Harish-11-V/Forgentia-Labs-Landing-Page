import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, Plus, Minus, Zap, Globe } from 'lucide-react';
import ForgeBackground from './ui/ForgeBackground';
import { TextReveal, SplitTextReveal } from './ui/Animations';
import MagneticButton from './ui/MagneticButton';
import { useCursor } from '../context/CursorContext';

const Hero = () => {
    const { setCursorVariant } = useCursor();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // Parallax effects
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section
            ref={containerRef}
            onMouseEnter={() => setCursorVariant('light')}
            className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-white"
        >

            {/* Background & HUD Layer */}
            <div className="absolute inset-0 z-0">
                <ForgeBackground />

                {/* Reduced White Wash for better visibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/30 to-white/90 z-10 pointer-events-none"></div>

                {/* HUD Elements - Lowered to top-32 to clear Navbar */}
                <div className="absolute top-32 left-10 flex flex-col gap-2 text-navy-900/30 font-mono text-xs select-none hidden md:flex">
                    <span>SYS.STATUS: ONLINE</span>
                    <span>LOC: CHENNAI, IN</span>
                    <span>ID: FORGE-X-LABS</span>
                </div>

                <div className="absolute top-32 right-10 flex flex-col items-end gap-2 text-navy-900/30 font-mono text-xs select-none hidden md:flex">
                    <span>LAT: 13.0827° N</span>
                    <span>LNG: 80.2707° E</span>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-navy-900/20 rounded-full"></div>
                        <div className="w-2 h-2 bg-navy-900/20 rounded-full"></div>
                    </div>
                </div>

                {/* Crosshairs */}
                <div className="absolute top-1/2 left-10 text-navy-900/20 hidden md:block"><Plus size={24} /></div>
                <div className="absolute top-1/2 right-10 text-navy-900/20 hidden md:block"><Plus size={24} /></div>
            </div>

            <motion.div
                style={{ y, opacity }}
                className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center"
            >
                {/* Badge - Tech Style */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="mb-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none border-x border-orange-500/50 bg-orange-50/50 text-orange-700 text-sm font-bold tracking-widest uppercase">
                        <Globe size={12} />
                        <span>Student AI Ecosystem</span>
                    </div>
                </motion.div>

                {/* Headline */}
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-navy-900 leading-[0.9] tracking-tighter mb-8 max-w-6xl relative">
                    <div className="block relative z-10 overflow-hidden">
                        <SplitTextReveal delay={0.1}>We Build</SplitTextReveal>
                    </div>
                    <div className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 pb-4 relative z-10 overflow-hidden">
                        <SplitTextReveal delay={0.3}>AI Products.</SplitTextReveal>
                    </div>

                    {/* Text Decorations */}
                    <div className="absolute -top-10 -left-10 text-navy-900/5 rotate-12 hidden lg:block">
                        <Zap size={100} />
                    </div>
                </h1>

                {/* Subdeadline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="max-w-2xl text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed font-light"
                >
                    <span className="text-navy-900 font-bold">ForgeX Labs</span> transforms student potential into professional power with <span className="border-b-2 border-orange-500/30">next-gen AI tools.</span>
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
                >
                    <MagneticButton className="group relative w-full sm:w-auto px-10 py-5 bg-navy-900 text-white rounded-full font-bold overflow-hidden shadow-[0_20px_50px_-12px_rgba(15,32,53,0.5)]">
                        <span className="relative flex items-center justify-center gap-2 z-10 group-hover:gap-4 transition-all duration-300">
                            Explore ResuForgeX <ArrowRight size={20} />
                        </span>
                        <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                    </MagneticButton>

                    <MagneticButton className="w-full sm:w-auto px-10 py-5 bg-white text-navy-900 border border-gray-200 rounded-full font-bold hover:border-orange-500 transition-all shadow-sm">
                        Partner With Us
                    </MagneticButton>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 group-hover:text-navy-900 transition-colors">Initialize</span>
                <ChevronDown size={24} className="text-orange-500" />
            </motion.div>
        </section>
    );
};

export default Hero;
