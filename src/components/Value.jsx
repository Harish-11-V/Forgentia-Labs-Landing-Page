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
                            className="p-6 md:p-8 rounded-2xl bg-white border border-gray-200 hover:border-orange-500/50 hover:shadow-xl transition-all duration-300 group text-center shadow-sm"
                        >
                            <div className="w-16 h-16 mx-auto rounded-full bg-navy-50 flex items-center justify-center text-navy-900 mb-6 group-hover:bg-orange-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                                {v.icon}
                            </div>
                            <h3 className="text-xl font-bold text-navy-900 mb-3">{v.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Value;
