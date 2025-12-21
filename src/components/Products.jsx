import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Briefcase, Video, ArrowUpRight, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

const BentoCard = ({ className, children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay }}
        className={cn(
            "group relative flex flex-col justify-between overflow-hidden rounded-3xl",
            "bg-navy-900/50 border border-white/5 hover:border-white/10 transition-colors",
            "backdrop-blur-xl",
            className
        )}
    >
        <div className="absolute inset-0 bg-noise opacity-[0.05] pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        {children}
    </motion.div>
);

const Products = () => {
    return (
        <section id="products" className="py-32 px-4 sm:px-6 lg:px-8 bg-navy-950 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            <div className="max-w-7xl mx-auto">
                <div className="mb-20 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-orange-500 font-semibold tracking-wider text-sm uppercase mb-4 block"
                    >
                        The Ecosystem
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold text-white tracking-tight"
                    >
                        Tools for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Modern Creator</span>
                    </motion.h2>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 h-auto lg:h-[800px]">

                    {/* Main Feature: ResuForgeX */}
                    <BentoCard className="col-span-1 md:col-span-6 lg:col-span-8 row-span-2 relative group-hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500">
                        <div className="p-8 md:p-12 z-10 flex flex-col h-full items-start justify-between">
                            <div>
                                <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-orange-500/20">
                                    <FileText size={28} />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4">ResuForgeX</h3>
                                <p className="text-gray-400 text-lg max-w-md">
                                    The flagship AI resume builder. Beat the ATS with precision-tailored CVs generated in seconds.
                                </p>
                            </div>

                            <a
                                href="http://localhost:5173"
                                className="inline-flex items-center gap-2 text-white font-medium group/btn mt-8"
                            >
                                <span className="border-b border-orange-500 pb-1">Launch Applicaton</span>
                                <ArrowUpRight size={18} className="text-orange-500 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                            </a>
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
                    <BentoCard className="col-span-1 md:col-span-3 lg:col-span-4 row-span-1 bg-gradient-to-b from-navy-900 to-navy-950" delay={0.2}>
                        <div className="p-8 z-10">
                            <div className="flex items-center justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                                    <Briefcase size={24} />
                                </div>
                                <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-gray-400 border border-white/5">
                                    Coming Soon
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">PortfolioForge</h3>
                            <p className="text-sm text-gray-400">Showcase your work with stunning, auto-generated case studies.</p>
                        </div>
                        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-blue-500/10 to-transparent"></div>
                    </BentoCard>

                    {/* Tertiary Feature: VideoForge */}
                    <BentoCard className="col-span-1 md:col-span-3 lg:col-span-4 row-span-1" delay={0.3}>
                        <div className="p-8 z-10">
                            <div className="flex items-center justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                                    <Video size={24} />
                                </div>
                                <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-gray-400 border border-white/5">
                                    Waitlist Open
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">VideoForge</h3>
                            <p className="text-sm text-gray-400">Content automation tools to monetize your creativity.</p>
                        </div>
                    </BentoCard>

                    {/* Stats / CTA Block */}
                    <BentoCard className="col-span-1 md:col-span-6 lg:col-span-12 row-span-1 bg-orange-500 overflow-hidden group" delay={0.4}>
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                        <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>

                        <div className="relative z-10 p-10 flex flex-col md:flex-row items-center justify-between text-white">
                            <div>
                                <h3 className="text-4xl font-bold mb-2">Ready to Forge Your Future?</h3>
                                <p className="text-orange-100/80 text-lg">Join 10,000+ students building with ForgeX.</p>
                            </div>
                            <button className="mt-6 md:mt-0 bg-white text-orange-600 px-8 py-3 rounded-full font-bold hover:bg-orange-50 transition-colors shadow-xl">
                                Get Started Now
                            </button>
                        </div>
                    </BentoCard>

                </div>
            </div>
        </section>
    );
};

export default Products;
