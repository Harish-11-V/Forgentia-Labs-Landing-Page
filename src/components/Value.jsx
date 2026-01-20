import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShieldCheck, TrendingUp, GraduationCap } from 'lucide-react';

const Value = () => {
    const values = [
        {
            icon: <Users size={32} />,
            title: "Built by Students",
            desc: "We live the Resume-Portfolio-Application cycle daily. We know exactly what's broken."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Ethical & Affordable",
            desc: "Premium AI shouldn't cost a fortune. Our tools are designed for student budgets."
        },
        {
            icon: <TrendingUp size={32} />,
            title: "Employability Focus",
            desc: "We don't just generate text. We optimize for ATS scores, recruiter readability, and impact."
        },
        {
            icon: <GraduationCap size={32} />,
            title: "Campus Ready",
            desc: "Partnering with university placement cells to upskill entire cohorts at scale."
        }
    ];

    return (
        <section className="py-12 md:py-24 bg-white border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Why ForgeX?</h2>
                    <p className="text-gray-500">The ForgeX Difference.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                    {values.map((v, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            whileHover={{ 
                                scale: 1.08, 
                                y: -12,
                                transition: { 
                                    type: "spring", 
                                    stiffness: 300, 
                                    damping: 20 
                                }
                            }}
                            className="relative p-6 md:p-8 rounded-2xl bg-white border border-gray-200 hover:border-orange-500 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 group text-center shadow-sm overflow-hidden cursor-pointer"
                        >
                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:via-orange-400/5 group-hover:to-amber-500/5 transition-all duration-500 rounded-2xl"></div>
                            
                            {/* Animated border glow */}
                            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 blur-xl opacity-20 group-hover:animate-pulse"></div>
                            </div>

                            {/* Content */}
                            <div className="relative z-10">
                                <motion.div 
                                    className="w-16 h-16 mx-auto rounded-full bg-navy-50 flex items-center justify-center text-navy-900 mb-6 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-500 group-hover:shadow-lg group-hover:shadow-orange-500/50"
                                    whileHover={{ 
                                        rotate: [0, -10, 10, -10, 0],
                                        scale: 1.15,
                                        transition: { duration: 0.5 }
                                    }}
                                >
                                    {v.icon}
                                </motion.div>
                                <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">{v.title}</h3>
                                <p className="text-sm text-gray-600 group-hover:text-gray-700 leading-relaxed transition-colors duration-300">{v.desc}</p>
                            </div>

                            {/* Corner accent */}
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-500/0 to-orange-500/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Value;
