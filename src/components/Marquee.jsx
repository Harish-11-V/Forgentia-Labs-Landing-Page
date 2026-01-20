import React from 'react';
import { motion } from 'framer-motion';

const Marquee = ({ text = "INNOVATION • EXCELLENCE • IMPACT", speed = 50, className = "" }) => {
    // Create multiple copies of the text for seamless looping
    const repeatedText = Array(20).fill(text).join('   ');

    return (
        <div className={`relative overflow-hidden py-12 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border-y-2 border-orange-200 ${className}`}>
            {/* Top Orange Glow */}
            <motion.div
                animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-1/4 w-96 h-24 bg-orange-400/20 blur-3xl"
            />
            
            {/* Bottom Orange Glow */}
            <motion.div
                animate={{
                    opacity: [0.4, 0.7, 0.4],
                    scale: [1.2, 1, 1.2],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-0 right-1/4 w-96 h-24 bg-amber-400/20 blur-3xl"
            />

            {/* Animated Particles */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [0, -100, 0],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeInOut"
                    }}
                    className="absolute w-2 h-2 bg-orange-400 rounded-full"
                    style={{
                        left: `${10 + i * 12}%`,
                        bottom: '20%',
                    }}
                />
            ))}

            {/* Main scrolling text with italic style */}
            <motion.div
                className="flex whitespace-nowrap relative z-10"
                animate={{
                    x: [0, -2000],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: speed,
                        ease: "linear",
                    },
                }}
            >
                <span 
                    className="text-4xl md:text-5xl font-bold italic text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 tracking-wide pr-8 drop-shadow-sm"
                    style={{ 
                        fontFamily: 'Georgia, serif',
                        letterSpacing: '0.08em'
                    }}
                >
                    {repeatedText}
                </span>
                <span 
                    className="text-4xl md:text-5xl font-bold italic text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 tracking-wide pr-8 drop-shadow-sm"
                    style={{ 
                        fontFamily: 'Georgia, serif',
                        letterSpacing: '0.08em'
                    }}
                >
                    {repeatedText}
                </span>
            </motion.div>
            
            {/* Accent lines with animation */}
            <motion.div 
                animate={{
                    scaleX: [0.8, 1, 0.8],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent"
            />
            <motion.div 
                animate={{
                    scaleX: [1, 0.8, 1],
                    opacity: [0.8, 0.5, 0.8],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
            />
            
            {/* Gradient overlays for smooth edges with orange tint */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-orange-50 to-transparent pointer-events-none z-20"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-orange-50 to-transparent pointer-events-none z-20"></div>
        </div>
    );
};

export default Marquee;
