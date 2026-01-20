import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Users, Code } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

const CTASection = () => {
    const solutions = [
        {
            icon: Sparkles,
            title: "Student Projects",
            description: "Get personalized guidance and tools for your academic and personal projects",
            color: "orange"
        },
        {
            icon: Users,
            title: "Career Support",
            description: "Resume optimization, portfolio building, and job application assistance",
            color: "blue"
        },
        {
            icon: Code,
            title: "Learning Resources",
            description: "Access tutorials, templates, and community support for continuous growth",
            color: "purple"
        }
    ];

    const colorClasses = {
        orange: "from-orange-500/10 to-orange-600/5 border-orange-500/20 text-orange-500",
        blue: "from-blue-500/10 to-blue-600/5 border-blue-500/20 text-blue-500",
        purple: "from-purple-500/10 to-purple-600/5 border-purple-500/20 text-purple-500"
    };

    return (
        <section className="py-32 px-4 sm:px-6 lg:px-8 bg-navy-950 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-8 tracking-tight leading-tight">
                        Ready to Level Up
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 mt-4">
                            Your Career?
                        </span>
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
                        Join thousands of students already transforming their careers with ForgeX Labs. 
                        Whether you need help with resumes, portfolios, or career planning, we've got you covered.
                    </p>
                </motion.div>

                {/* Solution Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {solutions.map((solution, index) => {
                        const Icon = solution.icon;
                        return (
                            <motion.div
                                key={solution.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`group relative p-10 md:p-12 rounded-3xl border bg-gradient-to-br ${colorClasses[solution.color]} 
                                    hover:scale-105 transition-all duration-300 cursor-pointer`}
                            >
                                <div className="relative z-10">
                                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colorClasses[solution.color]} 
                                        flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                        <Icon size={36} />
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{solution.title}</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed">{solution.description}</p>
                                </div>
                                
                                {/* Hover effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 
                                    group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center"
                >
                    <MagneticButton>
                        <button className="group px-12 py-5 bg-orange-500 hover:bg-orange-600 text-white font-bold 
                            rounded-full text-lg transition-all duration-300 shadow-lg shadow-orange-500/25 
                            hover:shadow-2xl hover:shadow-orange-500/40 flex items-center gap-3 mx-auto">
                            Get In Touch
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </MagneticButton>
                    
                    <p className="text-gray-500 text-sm mt-6">
                        Join 1000+ students already building with ForgeX Labs
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
