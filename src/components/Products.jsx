import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Briefcase, Video, ArrowUpRight, Sparkles, ArrowRight } from 'lucide-react';

const Products = () => {
    const products = [
        {
            title: "ResuForgeX",
            description: "AI-Powered Resume Builder. Create ATS-optimized resumes in minutes with our intelligent system that tailors your CV to match job descriptions perfectly.",
            icon: FileText,
            image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop",
            link: "http://localhost:5173",
            color: "orange",
            featured: true
        },
        {
            title: "PortfolioForge",
            description: "Automated Portfolio Builder. Showcase your projects with beautiful templates and AI-generated case studies that highlight your skills.",
            icon: Briefcase,
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
            color: "blue",
            status: "Coming Soon"
        },
        {
            title: "VideoForge",
            description: "Content Creation Studio. AI-assisted video editing and content generation tools designed for student creators and entrepreneurs.",
            icon: Video,
            image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop",
            color: "purple",
            status: "Waitlist Open"
        }
    ];

    const colorClasses = {
        orange: "from-orange-500/20 to-orange-600/10 group-hover:from-orange-500/30",
        blue: "from-blue-500/20 to-blue-600/10 group-hover:from-blue-500/30",
        purple: "from-purple-500/20 to-purple-600/10 group-hover:from-purple-500/30",
        green: "from-green-500/20 to-green-600/10 group-hover:from-green-500/30"
    };

    const iconColors = {
        orange: "bg-orange-500 text-white shadow-orange-500/50",
        blue: "bg-blue-500 text-white shadow-blue-500/50",
        purple: "bg-purple-500 text-white shadow-purple-500/50",
        green: "bg-green-500 text-white shadow-green-500/50"
    };

    return (
        <section id="products" className="py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

            <div className="max-w-7xl mx-auto">
                <div className="mb-20 text-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-orange-500 font-bold tracking-wider text-sm uppercase mb-4 block"
                    >
                        Our Products
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black text-navy-900 tracking-tight mb-6"
                    >
                        The ForgeX Labs Ecosystem
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed"
                    >
                        A comprehensive suite of AI-powered tools designed to help students succeed in their careers. 
                        From crafting the perfect resume to building stunning portfolios, ForgeX Labs provides everything 
                        you need to stand out in today's competitive landscape.
                    </motion.p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {products.map((product, index) => {
                        const Icon = product.icon;
                        return (
                            <motion.div
                                key={product.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className={`group relative overflow-hidden rounded-3xl bg-navy-950 
                                    ${product.featured ? 'md:col-span-2' : ''} 
                                    transition-all duration-500 cursor-pointer`}
                            >
                                {/* Animated Border on Hover */}
                                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <motion.div
                                        className="absolute inset-0"
                                        initial={{ background: 'linear-gradient(90deg, transparent 0%, transparent 100%)' }}
                                        whileHover={{
                                            background: [
                                                'linear-gradient(90deg, rgba(249, 115, 22, 0.6) 0%, transparent 10%, transparent 90%, rgba(249, 115, 22, 0.6) 100%)',
                                                'linear-gradient(180deg, rgba(249, 115, 22, 0.6) 0%, transparent 10%, transparent 90%, rgba(249, 115, 22, 0.6) 100%)',
                                                'linear-gradient(270deg, rgba(249, 115, 22, 0.6) 0%, transparent 10%, transparent 90%, rgba(249, 115, 22, 0.6) 100%)',
                                                'linear-gradient(360deg, rgba(249, 115, 22, 0.6) 0%, transparent 10%, transparent 90%, rgba(249, 115, 22, 0.6) 100%)',
                                            ]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                        style={{
                                            padding: '3px',
                                            borderRadius: '1.5rem',
                                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                            WebkitMaskComposite: 'xor',
                                            maskComposite: 'exclude'
                                        }}
                                    />
                                </div>
                                
                                {/* Glow Effect */}
                                <motion.div
                                    className="absolute inset-0 rounded-3xl bg-orange-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                    animate={{
                                        scale: [1, 1.05, 1],
                                        opacity: [0, 0.3, 0]
                                    }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                {/* Product Image */}
                                <div className="relative h-80 md:h-96 overflow-hidden">
                                    <img 
                                        src={product.image} 
                                        alt={product.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-t ${colorClasses[product.color]} transition-all duration-500`}></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent"></div>
                                    
                                    {/* Status Badge */}
                                    {product.status && (
                                        <div className="absolute top-6 right-6">
                                            <span className="px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full text-xs font-bold text-white border border-white/20">
                                                {product.status}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="relative p-8 md:p-10">
                                    <div className={`w-16 h-16 rounded-2xl ${iconColors[product.color]} 
                                        flex items-center justify-center mb-6 shadow-2xl 
                                        group-hover:scale-110 transition-transform`}>
                                        <Icon size={32} />
                                    </div>
                                    
                                    <h3 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
                                        {product.title}
                                    </h3>
                                    
                                    <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">
                                        {product.description}
                                    </p>

                                    {product.link && (
                                        <a
                                            href={product.link}
                                            className="inline-flex items-center gap-2 text-white font-bold group/btn"
                                        >
                                            <span className="border-b-2 border-orange-500 pb-1">Launch Application</span>
                                            <ArrowUpRight size={20} className="text-orange-500 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                                        </a>
                                    )}
                                </div>

                                {/* Hover gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <a 
                        href="#contact"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-navy-900 text-white 
                            rounded-full font-bold hover:bg-orange-500 transition-all duration-300 
                            shadow-lg hover:shadow-2xl hover:shadow-orange-500/25"
                    >
                        <span>Let's Build Together</span>
                        <ArrowRight size={20} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Products;
