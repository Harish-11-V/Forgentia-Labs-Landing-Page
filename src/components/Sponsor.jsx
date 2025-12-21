import React from 'react';
import { motion } from 'framer-motion';

const Sponsor = () => {
    return (
        <section className="relative py-32 bg-white overflow-hidden flex items-center justify-center border-t border-gray-100">
            {/* Spotlight Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100 rounded-full blur-[120px] pointer-events-none opacity-60"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">Looking to Sponsor or Collaborate?</h2>
                    <p className="text-xl text-gray-600 mb-10 font-light">
                        We welcome partnerships with universities, incubators, and organizations that share our mission of empowering students with AI tools.
                    </p>

                    <button className="px-10 py-4 bg-orange-600 text-white font-bold rounded-full text-lg shadow-lg hover:shadow-orange-200 hover:scale-105 transition-all duration-300 hover:bg-orange-700">
                        Contact ForgeX Labs
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Sponsor;
