import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FileText, Briefcase, Settings, Lightbulb, ArrowUpRight } from 'lucide-react';
import { useCursor } from '../context/CursorContext';

const ProductCard = ({ data, i }) => {
    return (
        <motion.div
            className="flex-shrink-0 w-[85vw] md:w-[600px] h-[65vh] md:h-[520px] bg-white border border-gray-100 rounded-[2rem] md:rounded-[3rem] p-6 md:p-14 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-orange-200 transition-colors"
        >
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-bl-[100%] -z-10 group-hover:scale-110 transition-transform duration-700"></div>

            <div>
                <div className="flex justify-between items-start mb-10">
                    <div className={`w-16 h-16 rounded-2xl ${data.color} flex items-center justify-center text-white shadow-lg`}>
                        {data.icon}
                    </div>
                    <span className="px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-navy-900 bg-white shadow-sm">
                        {data.status}
                    </span>
                </div>

                <h3 className="text-4xl font-black text-navy-900 mb-6">{data.title}</h3>
                <p className="text-xl text-gray-500 font-light leading-relaxed max-w-sm">{data.desc}</p>
            </div>

            <div className="flex justify-between items-end">
                <span className="text-gray-300 font-mono text-sm">0{i + 1} // PRODUCT</span>
                {data.link && (
                    <button className="w-16 h-16 rounded-full bg-navy-900 text-white flex items-center justify-center group-hover:bg-orange-600 transition-colors duration-300 shadow-lg">
                        <ArrowUpRight size={28} />
                    </button>
                )}
            </div>
        </motion.div>
    )
}

const Pipeline = () => {
    const { setCursorVariant } = useCursor();
    const targetRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });

    const [scrollRange, setScrollRange] = useState(0);

    useEffect(() => {
        const calculateScroll = () => {
            if (scrollContainerRef.current) {
                const width = scrollContainerRef.current.scrollWidth - window.innerWidth;
                // Add a buffer for mobile padding (24px + extra) to ensure full visibility
                setScrollRange(width + 40);
            }
        };

        calculateScroll();
        window.addEventListener('resize', calculateScroll);
        return () => window.removeEventListener('resize', calculateScroll);
    }, []);

    const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);

    const products = [
        {
            title: "ResuForgeX",
            desc: "AI-powered resume tailoring. Upload PDF + Job Description -> Get Recruiter Ready.",
            icon: <FileText size={32} />,
            status: "LIVE BETA",
            color: "bg-blue-600",
            link: true
        },
        {
            title: "PortForgeX",
            desc: "One-click portfolio generation. Turn your GitHub and Resume into a website.",
            icon: <Briefcase size={32} />,
            status: "CONCEPT",
            color: "bg-purple-600",
            link: false
        },
        // Placeholder to ensure scroll length feels right
        {
            title: "ForgeX Ecosystem",
            desc: "The complete suite for student career acceleration.",
            icon: <Lightbulb size={32} />,
            status: "FUTURE",
            color: "bg-navy-900",
            link: false
        }
    ];

    return (
        <section ref={targetRef} className="relative h-[250vh] bg-gray-50">
            {/* 
                LAYOUT FIX: FINAL BALANCE
                - items-end pb-12: Lifts cards gently (approx 3rem up).
                - top-24: Pushes title gently down (approx 6rem down).
                - This avoids the extremes of the previous attempts (where 40 collided and 4 was too far).
            */}
            <div className="sticky top-0 flex h-screen items-end pb-12 overflow-hidden">

                <div className="absolute top-24 left-6 md:left-20 z-10 max-w-[80vw]">
                    <h2 className="text-4xl md:text-6xl font-black text-navy-900 mb-2">The Pipeline</h2>
                    <p className="text-gray-400 text-lg md:text-xl font-light">Innovation rolling out.</p>
                </div>

                <motion.div ref={scrollContainerRef} style={{ x }} className="flex gap-8 md:gap-16 px-6 md:px-20 pl-6 md:pl-[40vw]">
                    {products.map((p, i) => (
                        <ProductCard key={i} data={p} i={i} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Pipeline;
