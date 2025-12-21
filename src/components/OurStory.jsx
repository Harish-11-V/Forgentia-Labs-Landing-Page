import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lightbulb, Users, ArrowUpRight, Code, Briefcase } from 'lucide-react';
import { useCursor } from '../context/CursorContext';

const OurStory = () => {
    const { setCursorVariant } = useCursor();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section
            ref={containerRef}
            onMouseEnter={() => setCursorVariant('default')}
            className="relative py-16 md:py-32 bg-navy-950 overflow-hidden text-white"
        >
            {/* Cinematic Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[100px]"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <span className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4 block border border-orange-500/30 w-fit mx-auto px-4 py-1 rounded-full bg-orange-500/10">Leadership</span>
                    <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
                        Architecting <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-orange-400">The Future.</span>
                    </h2>
                    <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
                        Combining deep technical expertise with strategic vision to revolutionize the student career ecosystem.
                    </p>
                </motion.div>

                {/* Founders Showcase */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">

                    {/* Sajiv - Tech */}
                    <motion.a
                        href="https://sajivjess.netlify.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -15, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="group relative block"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div className="relative bg-navy-900/80 backdrop-blur-xl border border-white/10 p-10 md:p-14 rounded-[2.5rem] h-full flex flex-col justify-between overflow-hidden">

                            {/* Decorative Grid */}
                            <div className="absolute top-0 right-0 p-8 opacity-20">
                                <Code size={64} className="text-blue-400" />
                            </div>

                            <div className="mb-6">
                                <div className="flex flex-row items-end gap-5 mb-6">
                                    <div className="shrink-0 w-40 h-48 rounded-3xl bg-blue-500/20 border-2 border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)] overflow-hidden relative group-hover:scale-105 transition-transform duration-500">
                                        <img
                                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
                                            alt="Sajiv Jess B I"
                                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                    <div className="mb-2">
                                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">Sajiv Jess B I</h3>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] md:text-xs font-mono text-blue-300">TECHNICAL LEAD</span>
                                            <span className="text-gray-500 text-[10px] md:text-xs font-mono">// ARCHITECT</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    Spearheading the AI infrastructure and generative algorithms. Focused on building scalable, intelligent systems that solve complex user problems with zero friction.
                                </p>
                            </div>

                            <div className="pt-8 border-t border-white/5 flex justify-between items-center group-hover:text-blue-400 transition-colors">
                                <span className="font-mono text-sm tracking-wider">Visionary</span>
                                <ArrowUpRight size={20} />
                            </div>
                        </div>
                    </motion.a>

                    {/* Santhosh - Business */}
                    <motion.div
                        whileHover={{ y: -15, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="group relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-red-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div className="relative bg-navy-900/80 backdrop-blur-xl border border-white/10 p-10 md:p-14 rounded-[2.5rem] h-full flex flex-col justify-between overflow-hidden">

                            {/* Decorative Grid */}
                            <div className="absolute top-0 right-0 p-8 opacity-20">
                                <Briefcase size={64} className="text-orange-400" />
                            </div>

                            <div className="mb-6">
                                <div className="flex flex-row items-end gap-5 mb-6">
                                    <div className="shrink-0 w-40 h-48 rounded-3xl bg-orange-500/20 border-2 border-orange-500/30 shadow-[0_0_30px_rgba(249,115,22,0.2)] overflow-hidden relative group-hover:scale-105 transition-transform duration-500">
                                        <img
                                            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop"
                                            alt="Santhosh Kumar K"
                                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                        />
                                    </div>
                                    <div className="mb-2">
                                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">Santhosh Kumar K</h3>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] md:text-xs font-mono text-orange-300">BUSINESS LEAD</span>
                                            <span className="text-gray-500 text-[10px] md:text-xs font-mono">// STRATEGIST</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    Driving operational excellence and market strategy. Transforming technical innovation into viable, impactful products that reach the students who need them most.
                                </p>
                            </div>

                            <div className="pt-8 border-t border-white/5 flex justify-between items-center group-hover:text-orange-400 transition-colors">
                                <span className="font-mono text-sm tracking-wider">Operator</span>
                                <ArrowUpRight size={20} />
                            </div>
                        </div>
                    </motion.div>

                </div>

                {/* Footer Tagline - Kept as Brand Element */}
                <div className="text-center mt-32">
                    <p className="text-sm font-mono text-gray-600 mb-4">OUR MISSION STATEMENT</p>
                    <p className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-navy-900 opacity-60">
                        "For Engineering Students,<br /> by Engineering Students."
                    </p>
                </div>

            </div>
        </section>
    );
};

export default OurStory;
