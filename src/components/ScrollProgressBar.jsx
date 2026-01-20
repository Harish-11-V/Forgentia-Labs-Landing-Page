import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgressBar = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 150,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="fixed top-0 left-0 right-0 z-[9999] h-1.5 bg-gray-900/20">
            {/* Main Progress Bar with Gradient and Glow */}
            <motion.div
                className="h-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 origin-left relative overflow-visible"
                style={{ scaleX }}
            >
                {/* Animated Glow Effect */}
                <motion.div
                    animate={{
                        opacity: [0.6, 1, 0.6],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 blur-sm"
                />
                
                {/* Sparkle Effect at Progress End */}
                <motion.div
                    animate={{
                        scale: [0.8, 1.2, 0.8],
                        opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg shadow-orange-500/80"
                >
                    {/* Outer Glow Ring */}
                    <motion.div
                        animate={{
                            scale: [1, 2, 1],
                            opacity: [0.8, 0, 0.8],
                        }}
                        transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "easeOut"
                        }}
                        className="absolute inset-0 bg-orange-400 rounded-full"
                    />
                </motion.div>

                {/* Light Streaks */}
                <motion.div
                    animate={{
                        x: ['-100%', '200%'],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-1/3"
                />
            </motion.div>

            {/* Bottom Glow Shadow */}
            <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500/30 via-amber-500/30 to-orange-500/30 blur-md"
                style={{ scaleX, width: '100%' }}
            />
        </div>
    );
};

export default ScrollProgressBar;
