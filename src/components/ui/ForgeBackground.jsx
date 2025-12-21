import React from 'react';
import { motion } from 'framer-motion';

const ForgeBackground = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
            {/* Intense Technical Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)]"></div>

            {/* Secondary Micro Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_40%,transparent_100%)]"></div>

            {/* Central "Forge" Reactor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px]">

                {/* Core Glow - Stronger */}
                <div className="absolute inset-0 bg-orange-500/10 blur-[100px] rounded-full animate-pulse-slow mix-blend-multiply"></div>

                {/* Ring 1 - Outer Dashed - Slow Rotate */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border border-navy-900/10 rounded-full border-dashed"
                ></motion.div>

                {/* Ring 2 - Tech Scale Ring */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[8%] left-[8%] right-[8%] bottom-[8%] border border-navy-900/5 rounded-full flex items-center justify-center"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full blur-sm"></div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-navy-900 rounded-full"></div>
                </motion.div>

                {/* Ring 3 - Tilted 3D Orbit - Primary */}
                <motion.div
                    animate={{ rotate: 360, rotateX: 65, rotateY: 35 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[20%] left-[20%] w-[60%] h-[60%] border-[2px] border-orange-500/40 rounded-full shadow-[0_0_30px_rgba(255,107,0,0.3)]"
                ></motion.div>

                {/* Ring 3.1 - Tilted 3D Orbit - Counter */}
                <motion.div
                    animate={{ rotate: -360, rotateX: -65, rotateY: -35 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[20%] left-[20%] w-[60%] h-[60%] border border-navy-900/20 rounded-full"
                ></motion.div>

                {/* Geometric Accents */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-navy-900/20 to-transparent"></div>
                <div className="absolute top-0 left-1/2 h-full w-[1px] bg-gradient-to-b from-transparent via-navy-900/20 to-transparent"></div>

            </div>
        </div>
    );
};

export default ForgeBackground;
