import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';

const MouseFollower = () => {
    const { cursorVariant } = useCursor();
    const cursorSize = 20;
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth physics for the follower
    const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const moveMouse = (e) => {
            mouseX.set(e.clientX - cursorSize / 2);
            mouseY.set(e.clientY - cursorSize / 2);
        };

        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        window.addEventListener('mousemove', moveMouse);

        // Add listeners to all clickable elements
        const clickables = document.querySelectorAll('a, button, input, textarea, .hover-trigger');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        // MutationObserver to attach listeners to dynamic elements (like mobile menu items)
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.addedNodes.length) {
                    const newClickables = document.querySelectorAll('a, button, input, .hover-trigger');
                    newClickables.forEach(el => {
                        el.removeEventListener('mouseenter', handleMouseEnter); // clean up duplicates
                        el.removeEventListener('mouseleave', handleMouseLeave);
                        el.addEventListener('mouseenter', handleMouseEnter);
                        el.addEventListener('mouseleave', handleMouseLeave);
                    });
                }
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveMouse);
            clickables.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
            observer.disconnect();
        };
    }, []);

    // Determine color based on variant
    const bgColor = cursorVariant === 'light' ? 'bg-navy-900' : 'bg-orange-500';

    return (
        <motion.div
            style={{ x, y }}
            className={`fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9999] mix-blend-normal ${bgColor}
                ${isHovering ? 'scale-[3] opacity-50' : 'scale-100 opacity-100'}
            `}
            transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
        />
    );
};

export default MouseFollower;
