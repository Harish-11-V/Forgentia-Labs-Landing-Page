import React from 'react';
import { motion } from 'framer-motion';
import { FadeInStagger, FadeInItem } from './ui/Animations';
import { useCursor } from '../context/CursorContext';

const Mission = () => {
    const { setCursorVariant } = useCursor();
    return (
        <section
            id="mission"
            onMouseEnter={() => setCursorVariant('light')}
            className="py-16 md:py-32 bg-white relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">

                    {/* Sticky Content - Disabled on Mobile */}
                    <div className="relative md:sticky md:top-32">
                        <FadeInStagger>
                            <FadeInItem>
                                <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-6 block border-l-2 border-orange-600 pl-4">Our Mission</span>
                            </FadeInItem>
                            <FadeInItem>
                                <h2 className="text-4xl md:text-7xl font-black text-navy-900 mb-8 leading-tight md:leading-[0.9]">
                                    We Don't Just <br /> <span className="text-gray-200">Build Tools.</span>
                                </h2>
                            </FadeInItem>
                            <FadeInItem>
                                <h2 className="text-5xl md:text-7xl font-black text-navy-900 mb-12 leading-[0.9]">
                                    We Build <span className="text-orange-500">Careers.</span>
                                </h2>
                            </FadeInItem>

                            <FadeInItem>
                                <p className="text-xl text-gray-600 font-light leading-relaxed max-w-md">
                                    The gap between graduation and employment is widening. We are the bridge, built by those who are crossing it right now.
                                </p>
                            </FadeInItem>
                        </FadeInStagger>
                    </div>

                    {/* Scrollable Timeline */}
                    <div className="relative border-l border-gray-100 pl-16 py-8 space-y-24">
                        {[
                            { year: '2023', title: 'The Problem', desc: 'Identified the disconnect. 80% of student resumes are rejected by ATS before a human sees them. We decided to fight back.' },
                            { year: '2024', title: 'ResuForgeX', desc: 'Launched our flagship AI tailoring engine. 5,000+ students helped in beta. 30% increase in interview callbacks.' },
                            { year: '2025', title: 'The Ecosystem', desc: 'Expanding to Portfolio generation. Creating a unified platform where skills are proved, not just stated.' }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-20%" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="relative group"
                            >
                                <span className="absolute -left-[71px] top-2 w-4 h-4 rounded-full bg-white border-[3px] border-gray-200 group-hover:border-orange-500 group-hover:scale-125 transition-all duration-300 z-10"></span>
                                <span className="text-9xl font-black text-gray-50 absolute -top-12 -left-10 -z-10 group-hover:text-orange-50 transition-colors duration-500 select-none">{item.year}</span>

                                <h3 className="text-3xl font-bold text-navy-900 mb-4 pt-2 group-hover:text-orange-600 transition-colors">{item.title}</h3>
                                <p className="text-lg text-gray-500 font-light leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Mission;
