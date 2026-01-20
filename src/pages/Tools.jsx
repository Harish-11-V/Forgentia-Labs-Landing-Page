import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Briefcase, Video, ArrowUpRight, Home } from 'lucide-react';
import { cn } from '../lib/utils';

const BentoCard = ({ className, children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay }}
        whileHover={{ y: -5 }}
        className={cn(
            "group relative flex flex-col justify-between overflow-hidden rounded-3xl",
            "bg-white border-2 border-gray-200 hover:border-orange-300 transition-all duration-300",
            "shadow-lg hover:shadow-2xl",
            className
        )}
    >
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        {children}
    </motion.div>
);

const Tools = () => {
    return (
        <div className="min-h-screen bg-white pt-24 relative overflow-hidden">
            {/* Animated Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Gradient orbs */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-20 right-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                    className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl"
                />
            </div>

            {/* Back Button - Fixed visibility */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 relative z-10">
                <Link to="/" className="inline-flex items-center gap-2 text-navy-900 hover:text-orange-500 transition-colors bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                    <Home size={18} />
                    <span className="text-sm font-medium">Back to Home</span>
                </Link>
            </div>

            <section id="tools" className="py-16 px-4 sm:px-6 lg:px-8 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="mb-20 text-center">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-orange-500 font-bold tracking-wider text-sm uppercase mb-4 block"
                        >
                            The Ecosystem
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-black text-navy-900 tracking-tight"
                        >
                            Tools for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Modern Creator</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-600 text-xl mt-6 max-w-3xl mx-auto leading-relaxed"
                        >
                            Powerful tools designed to help you build, create, and grow in the modern digital landscape. From resumes to portfolios to content creation.
                        </motion.p>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 h-auto lg:h-[800px]">

                        {/* Main Feature: ResuForgeX */}
                        <BentoCard className="col-span-1 md:col-span-6 lg:col-span-8 row-span-2 relative group-hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 bg-gradient-to-br from-orange-50 to-white border-orange-200">
                            <div className="p-8 md:p-12 z-10 flex flex-col h-full items-start justify-between">
                                <div>
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center text-white mb-6 shadow-xl shadow-orange-500/30"
                                    >
                                        <FileText size={32} />
                                    </motion.div>
                                    <h3 className="text-4xl font-black text-navy-900 mb-4">ResuForgeX</h3>
                                    <p className="text-gray-600 text-lg max-w-md leading-relaxed">
                                        The flagship AI resume builder. Beat the ATS with precision-tailored CVs generated in seconds.
                                    </p>
                                    <div className="mt-8 space-y-3">
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 }}
                                            className="flex items-start gap-3"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
                                            <p className="text-gray-600 text-base">AI-powered resume optimization</p>
                                        </motion.div>
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.4 }}
                                            className="flex items-start gap-3"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
                                            <p className="text-gray-600 text-base">ATS-friendly templates</p>
                                        </motion.div>
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.5 }}
                                            className="flex items-start gap-3"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
                                            <p className="text-gray-600 text-base">Real-time content suggestions</p>
                                        </motion.div>
                                    </div>
                                </div>

                                <motion.a
                                    href="http://localhost:5173"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-full font-bold group/btn mt-8 shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transition-all"
                                >
                                    <span>Launch Application</span>
                                    <ArrowUpRight size={18} className="text-orange-500 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                                </motion.a>
                            </div>

                            {/* Abstract UI Mockup */}
                            <div className="absolute right-[-10%] bottom-[-10%] w-[60%] h-[70%] bg-navy-800 rounded-tl-3xl border-l border-t border-white/10 p-4 shadow-2xl skew-x-[-12deg] skew-y-[12deg] opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500">
                                <div className="w-full h-full bg-navy-950/80 rounded-xl p-4 space-y-3">
                                    <div className="h-4 w-1/3 bg-white/10 rounded"></div>
                                    <div className="h-2 w-full bg-white/5 rounded"></div>
                                    <div className="h-2 w-2/3 bg-white/5 rounded"></div>
                                    <div className="h-20 w-full bg-white/5 rounded mt-4"></div>
                                </div>
                            </div>
                        </BentoCard>

                        {/* Secondary Feature: PortfolioForge */}
                        <BentoCard className="col-span-1 md:col-span-3 lg:col-span-4 row-span-1 bg-gradient-to-br from-blue-50 to-white border-blue-200" delay={0.2}>
                            <div className="p-8 z-10 relative">
                                <div className="flex items-center justify-between mb-6">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: -5 }}
                                        className="w-14 h-14 rounded-xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30"
                                    >
                                        <Briefcase size={28} />
                                    </motion.div>
                                    <span className="px-4 py-1.5 bg-blue-500/10 rounded-full text-xs font-bold text-blue-600 border border-blue-500/20">
                                        Coming Soon
                                    </span>
                                </div>
                                <h3 className="text-2xl font-black text-navy-900 mb-3">PortfolioForge</h3>
                                <p className="text-gray-600 leading-relaxed">Showcase your work with stunning, auto-generated case studies and portfolios.</p>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-blue-500/10 to-transparent"></div>
                        </BentoCard>

                        {/* Tertiary Feature: VideoForge */}
                        <BentoCard className="col-span-1 md:col-span-3 lg:col-span-4 row-span-1 bg-gradient-to-br from-purple-50 to-white border-purple-200" delay={0.3}>
                            <div className="p-8 z-10 relative">
                                <div className="flex items-center justify-between mb-6">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="w-14 h-14 rounded-xl bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/30"
                                    >
                                        <Video size={28} />
                                    </motion.div>
                                    <span className="px-4 py-1.5 bg-purple-500/10 rounded-full text-xs font-bold text-purple-600 border border-purple-500/20">
                                        Waitlist Open
                                    </span>
                                </div>
                                <h3 className="text-2xl font-black text-navy-900 mb-3">VideoForge</h3>
                                <p className="text-gray-600 leading-relaxed">Content automation tools to monetize your creativity and expand your reach.</p>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-purple-500/10 to-transparent"></div>
                        </BentoCard>

                        {/* Stats / CTA Block */}
                        <BentoCard className="col-span-1 md:col-span-6 lg:col-span-12 row-span-1 bg-gradient-to-r from-orange-500 to-orange-600 overflow-hidden group border-0" delay={0.4}>
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.3, 0.5, 0.3],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -right-20 -top-20 w-96 h-96 bg-white/20 rounded-full blur-3xl"
                            />

                            <div className="relative z-10 p-10 md:p-12 flex flex-col md:flex-row items-center justify-between text-white">
                                <div>
                                    <h3 className="text-4xl md:text-5xl font-black mb-3">Ready to Forge Your Future?</h3>
                                    <p className="text-orange-100 text-xl">Join 10,000+ students building with ForgeX.</p>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="mt-6 md:mt-0 bg-white text-orange-600 px-10 py-4 rounded-full font-black hover:bg-orange-50 transition-colors shadow-2xl text-lg"
                                >
                                    Get Started Now
                                </motion.button>
                            </div>
                        </BentoCard>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Tools;
