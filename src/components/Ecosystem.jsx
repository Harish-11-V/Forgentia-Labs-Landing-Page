import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Briefcase } from 'lucide-react';

const Ecosystem = () => {
    return (
        <section id="ecosystem" className="py-24 bg-gray-50 relative border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-navy-900 mb-16">The Unified Ecosystem</h2>

                <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">

                    {/* Node 1 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center z-10"
                    >
                        <div className="w-24 h-24 rounded-full bg-white border-2 border-orange-500 flex items-center justify-center text-orange-600 shadow-lg mb-4">
                            <FileText size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-navy-900">Tailor</h3>
                        <p className="text-sm text-gray-500">Resume Optimization</p>
                    </motion.div>

                    {/* Connector 1 */}
                    <div className="hidden md:flex flex-1 h-[2px] bg-gradient-to-r from-orange-400 to-blue-400 max-w-[150px] relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-50 p-2 text-gray-400">
                            <ArrowRight size={16} />
                        </div>
                    </div>
                    <div className="md:hidden w-[2px] h-[50px] bg-gradient-to-b from-orange-400 to-blue-400"></div>


                    {/* Node 2 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center z-10"
                    >
                        <div className="w-24 h-24 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center text-blue-600 shadow-lg mb-4">
                            <Briefcase size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-navy-900">Showcase</h3>
                        <p className="text-sm text-gray-500">Portfolio Generation</p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Ecosystem;
