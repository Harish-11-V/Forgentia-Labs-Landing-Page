import React from 'react';
import { motion } from 'framer-motion';

const Founders = () => {
    return (
        <section id="team" className="py-24 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Story Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-orange-600 font-bold tracking-wider text-sm uppercase mb-4 block">Our Story</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-navy-900 mb-6">Born in the Dorm Room. <br /> Scaled for Impact.</h2>
                        <div className="prose prose-lg text-gray-600 font-light">
                            <p className="mb-4">
                                ForgeX Labs started with a simple observation: students are building incredible things, but struggling to communicate their value to the world.
                            </p>
                            <p className="mb-4">
                                As students ourselves, we faced the same ATS rejections and blank portfolio pages. We decided to fix it using the latest in Generative AI.
                            </p>
                            <p>
                                Today, we're a team of engineers and designers building the ecosystem we wish we had.
                            </p>
                        </div>
                    </motion.div>

                    {/* Founder Card / Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-orange-200 blur-3xl -z-10 rounded-full opacity-50"></div>
                        <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5 font-black text-9xl text-navy-900 select-none leading-none">FX</div>

                            <div className="flex items-center gap-6 mb-8">
                                <div className="w-20 h-20 bg-gray-100 rounded-full overflow-hidden border-2 border-orange-500">
                                    {/* Placeholder Avatar */}
                                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300"></div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-navy-900">The Founders</h3>
                                    <p className="text-orange-600 font-medium">ForgeX Labs</p>
                                </div>
                            </div>

                            <p className="text-gray-600 italic">
                                "We believe every student deserves world-class tools to forge their own path. This is just the beginning."
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Founders;
