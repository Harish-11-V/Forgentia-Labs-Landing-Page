import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Play, Maximize2, Volume2 } from 'lucide-react';
import { useCursor } from '../context/CursorContext';

const Trailer = () => {
    const { setCursorVariant } = useCursor();
    const containerRef = useRef(null);
    const videoContainerRef = useRef(null);

    // 3D Tilt Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const handleMouseMove = (e) => {
        const rect = videoContainerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateX = (e.clientY - centerY) / 25; // Sensitivity
        const rotateY = (e.clientX - centerX) / 25;

        x.set(rotateY);
        y.set(-rotateX);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section
            ref={containerRef}
            onMouseEnter={() => setCursorVariant('default')}
            className="relative min-h-[50vh] md:min-h-screen bg-navy-950 overflow-hidden flex flex-col items-center justify-start pt-20 md:pt-32 pb-20 text-white"
        >
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vw] bg-orange-600/20 blur-[150px] rounded-full pointer-events-none"></div>

            {/* Typography - Separate from Video */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-8 relative z-10 px-4"
            >
                <div className="flex items-center justify-center gap-4 mb-4">
                    <span className="h-[1px] w-8 md:w-12 bg-orange-500/50"></span>
                    <p className="text-orange-500 font-mono text-[10px] md:text-xs tracking-[0.4em] uppercase">The Manifesto</p>
                    <span className="h-[1px] w-8 md:w-12 bg-orange-500/50"></span>
                </div>
                <h2 className="text-3xl md:text-6xl font-black text-white leading-tight tracking-tighter">
                    THE REVOLUTION <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">IS GENERATED.</span>
                </h2>
            </motion.div>

            {/* The Floating Video Player */}
            <motion.div
                ref={videoContainerRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX: mouseY, rotateY: mouseX, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-[95vw] md:w-[80vw] max-w-4xl max-h-[50vh] md:max-h-[60vh] aspect-video rounded-2xl md:rounded-3xl bg-black border border-white/10 shadow-2xl overflow-hidden group perspective-1000"
            >
                {/* Screen Glare/Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-20 z-20 pointer-events-none rounded-3xl"></div>

                {/* Video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 scale-105"
                >
                    <source src="https://cdn.coverr.co/videos/coverr-surrounding-code-lines-5244/1080p.mp4" type="video/mp4" />
                </video>

                {/* HUD Overlay */}
                <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-12">
                    {/* Top HUD */}
                    <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <div className="flex gap-2 items-center text-xs font-mono text-orange-400">
                            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                            LIVE FEED
                        </div>
                        <div className="text-xs font-mono text-white/50">
                            SEQ.001 // SYSTEM_INIT
                        </div>
                    </div>

                    {/* Center Play Button */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 translate-z-10">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center group/btn shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:bg-orange-500/20 hover:border-orange-500/50 transition-all duration-300"
                        >
                            <Play size={40} className="text-white fill-white translate-x-1 group-hover/btn:scale-110 transition-transform" />
                        </motion.button>
                    </div>

                    {/* Bottom HUD */}
                    <div className="flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <div className="flex gap-4">
                            <Volume2 size={20} className="text-white/70 hover:text-white cursor-pointer" />
                            <div className="w-32 h-1 bg-white/20 rounded-full self-center">
                                <motion.div
                                    className="h-full bg-orange-500 rounded-full"
                                    initial={{ width: "0%" }}
                                    whileInView={{ width: "45%" }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </div>
                        </div>
                        <Maximize2 size={20} className="text-white/70 hover:text-white cursor-pointer" />
                    </div>
                </div>

                {/* Corner Accents - Future Tech Vibe */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-orange-500/30 rounded-tl-3xl"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-orange-500/30 rounded-br-3xl"></div>

            </motion.div>

        </section>
    );
};

export default Trailer;
