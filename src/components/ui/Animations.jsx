import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Basic Block Reveal (Word/Line level)
export const TextReveal = ({ children, className, delay = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <span ref={ref} className={className} style={{ display: 'block', overflow: 'hidden' }}>
            <motion.span
                initial={{ y: "100%" }}
                animate={isInView ? { y: 0 } : { y: "100%" }}
                transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay }}
                style={{ display: 'block' }}
            >
                {children}
            </motion.span>
        </span>
    );
};

// Advanced Character Split Reveal (Cinematic)
export const SplitTextReveal = ({ children, className, delay = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });
    
    // Handle both string and JSX children
    const text = typeof children === 'string' ? children : 
                 (children?.props?.children || children);

    return (
        <span ref={ref} className={className} aria-label={typeof text === 'string' ? text : ''}>
            {typeof text === 'string' ? (
                text.split('').map((char, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 50, rotateX: 90 }}
                        animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: 90 }}
                        transition={{
                            duration: 0.8,
                            ease: [0.33, 1, 0.68, 1],
                            delay: delay + (i * 0.03)
                        }}
                        style={{ display: 'inline-block', transformOrigin: 'bottom' }}
                    >
                        {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                ))
            ) : (
                <motion.span
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay }}
                    style={{ display: 'inline-block' }}
                >
                    {children}
                </motion.span>
            )}
        </span>
    );
}

// Stagger Container
export const FadeInStagger = ({ children, className, delay = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: delay } },
                hidden: {}
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

// Stagger Item
export const FadeInItem = ({ children }) => {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
        >
            {children}
        </motion.div>
    )
}
