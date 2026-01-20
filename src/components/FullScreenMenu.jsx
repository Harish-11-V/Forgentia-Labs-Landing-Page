import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, Package, Grid3x3, Users, Mail, Linkedin, Twitter, Sparkles, ArrowUpRight, CircleDot, X, Clock, Zap } from 'lucide-react';

const FullScreenMenu = ({ isOpen, onClose }) => {
    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const [currentTime, setCurrentTime] = useState(new Date());

    // Update time every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const menuItems = [
        { 
            label: 'HOME', 
            href: '/', 
            icon: Home,
            subItems: null,
            isRoute: true
        },
        { 
            label: 'PRODUCT', 
            href: '#products', 
            icon: Package,
            subItems: ['ResuForgeX', 'PortfolioForge', 'VideoForge'],
            isRoute: false
        },
        { 
            label: 'PLATFORM', 
            href: '/tools', 
            icon: Grid3x3,
            subItems: ['All Tools', 'Integration', 'Features'],
            isRoute: true
        },
        { 
            label: 'COMPANY', 
            href: '#team', 
            icon: Users,
            subItems: ['About', 'Team', 'Careers'],
            isRoute: false
        },
        { 
            label: 'CONTACT', 
            href: '#contact', 
            icon: Mail,
            subItems: null,
            isRoute: false
        },
    ];

    const socialLinks = [
        { label: 'LinkedIn', href: '#', icon: Linkedin },
        { label: 'Twitter', href: '#', icon: Twitter },
    ];

    const handleLinkClick = () => {
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="fixed inset-0 z-[100] bg-gradient-to-br from-navy-900 via-slate-900 to-gray-900 overflow-hidden"
                >
                    {/* Animated Background Effects */}
                    <div className="absolute inset-0 overflow-hidden">
                        {/* Gradient Orbs - Enhanced */}
                        <motion.div
                            animate={{
                                scale: [1, 1.4, 1],
                                opacity: [0.4, 0.7, 0.4],
                                x: [0, 150, 0],
                                y: [0, -80, 0],
                            }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-orange-500/40 rounded-full blur-[150px]"
                        />
                        <motion.div
                            animate={{
                                scale: [1.2, 1, 1.2],
                                opacity: [0.3, 0.6, 0.3],
                                x: [0, -100, 0],
                                y: [0, 100, 0],
                            }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-amber-500/30 rounded-full blur-[140px]"
                        />
                        <motion.div
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.3, 0.5, 0.3],
                                x: [0, 80, 0],
                                y: [0, -100, 0],
                            }}
                            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-1/2 right-1/3 w-96 h-96 bg-cyan-500/30 rounded-full blur-[120px]"
                        />
                        <motion.div
                            animate={{
                                scale: [1.1, 1, 1.1],
                                opacity: [0.2, 0.4, 0.2],
                                x: [0, -60, 0],
                                y: [0, 60, 0],
                            }}
                            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[130px]"
                        />
                        
                        {/* Grid Pattern Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
                        
                        {/* Sparkle Particles */}
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ 
                                    opacity: 0,
                                    x: Math.random() * window.innerWidth,
                                    y: Math.random() * window.innerHeight,
                                }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    scale: [0, 1, 0],
                                }}
                                transition={{
                                    duration: 3 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 3,
                                }}
                                className="absolute w-1 h-1 bg-orange-400 rounded-full"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                }}
                            />
                        ))}
                    </div>

                    {/* Header */}
                    <div className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="flex items-center gap-3"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            >
                                <Sparkles className="text-orange-500" size={24} />
                            </motion.div>
                            <span className="text-2xl font-black text-white tracking-tighter">
                                Forgentia<span className="text-orange-500"> Labs</span>
                            </span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="flex items-center gap-4"
                        >
                            {/* Simple Clock */}
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                <Clock className="text-white" size={18} />
                                <span className="text-white text-sm font-medium">
                                    {currentTime.toLocaleTimeString('en-US', { 
                                        hour: '2-digit', 
                                        minute: '2-digit',
                                        second: '2-digit',
                                        hour12: true 
                                    })}
                                </span>
                            </div>
                            
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-colors"
                            >
                                <X className="text-white" size={20} strokeWidth={2} />
                            </button>
                        </motion.div>
                    </div>

                    {/* Main Content */}
                    <div className="relative z-10 flex h-[calc(100vh-180px)] py-8">
                        {/* Left Side - Menu Items */}
                        <div className="flex-1 flex items-center justify-center px-8">
                            <div className="space-y-4 max-w-3xl w-full">
                                {menuItems.map((item, index) => {
                                    const Icon = item.icon;
                                    return (
                                        <motion.div
                                            key={item.label}
                                            initial={{ opacity: 0, x: -50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ 
                                                delay: 0.3 + index * 0.1,
                                                type: "spring",
                                                stiffness: 100
                                            }}
                                            className="group"
                                        >
                                            {item.isRoute ? (
                                                <Link
                                                    to={item.href}
                                                    onClick={handleLinkClick}
                                                    className="block"
                                                >
                                                    <motion.div 
                                                        whileHover={{ x: 10 }}
                                                        className="relative flex items-center gap-6 p-5 rounded-3xl hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 transition-all duration-300 border-2 border-transparent hover:border-orange-500/50 overflow-hidden group"
                                                    >
                                                        {/* Glow on Hover */}
                                                        <motion.div
                                                            className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-orange-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
                                                        />
                                                        <motion.div
                                                            whileHover={{ scale: 1.2, rotate: 5 }}
                                                            className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30 group-hover:border-orange-500 transition-all"
                                                        >
                                                            <Icon className="text-orange-400 group-hover:text-orange-300" size={28} />
                                                        </motion.div>
                                                        <div className="flex-1">
                                                            <motion.h2 
                                                                className="text-4xl md:text-6xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300 flex items-center gap-4"
                                                            >
                                                                {item.label}
                                                                <motion.span
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    whileHover={{ opacity: 1, x: 0 }}
                                                                    className="opacity-0 group-hover:opacity-100"
                                                                >
                                                                    <ArrowUpRight size={32} className="text-orange-400" />
                                                                </motion.span>
                                                            </motion.h2>
                                                            {item.subItems && (
                                                                <div className="mt-3 flex flex-wrap gap-3">
                                                                    {item.subItems.map((subItem, idx) => (
                                                                        <span 
                                                                            key={subItem}
                                                                            className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-orange-400 hover:border-orange-400/30 transition-all"
                                                                        >
                                                                            {subItem}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                </Link>
                                            ) : (
                                                <a
                                                    href={item.href}
                                                    onClick={handleLinkClick}
                                                    className="block"
                                                >
                                                    <motion.div 
                                                        whileHover={{ x: 10 }}
                                                        className="relative flex items-center gap-6 p-5 rounded-3xl hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 transition-all duration-300 border-2 border-transparent hover:border-orange-500/50 overflow-hidden group"
                                                    >
                                                        {/* Glow on Hover */}
                                                        <motion.div
                                                            className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-orange-500/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
                                                        />
                                                        <motion.div
                                                            whileHover={{ scale: 1.2, rotate: 8 }}
                                                            className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500/30 to-amber-500/30 flex items-center justify-center border-2 border-orange-400/50 group-hover:border-orange-400 transition-all shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40"
                                                        >
                                                            <motion.div
                                                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                                                                transition={{ duration: 2, repeat: Infinity }}
                                                                className="absolute inset-0 bg-orange-400/20 rounded-2xl blur-md"
                                                            />
                                                            <Icon className="relative z-10 text-orange-300 group-hover:text-orange-200" size={32} />
                                                        </motion.div>
                                                        <div className="flex-1">
                                                            <motion.h2 
                                                                className="text-4xl md:text-6xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300 flex items-center gap-4"
                                                            >
                                                                {item.label}
                                                                <motion.span
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    whileHover={{ opacity: 1, x: 0 }}
                                                                    className="opacity-0 group-hover:opacity-100"
                                                                >
                                                                    <ArrowUpRight size={32} className="text-orange-400" />
                                                                </motion.span>
                                                            </motion.h2>
                                                            {item.subItems && (
                                                                <div className="mt-3 flex flex-wrap gap-3">
                                                                    {item.subItems.map((subItem, idx) => (
                                                                        <span 
                                                                            key={subItem}
                                                                            className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-orange-400 hover:border-orange-400/30 transition-all"
                                                                        >
                                                                            {subItem}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                </a>
                                            )}
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Side - Image and Additional Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, type: "spring" }}
                            className="hidden lg:flex flex-col justify-center items-start px-16 max-w-lg"
                        >
                            {/* Decorative Card with Floating Animation */}
                            <motion.div 
                                animate={{ 
                                    y: [0, -20, 0],
                                    rotateY: [0, 5, 0],
                                }}
                                transition={{ 
                                    duration: 6, 
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="relative w-full aspect-[5/4] rounded-3xl overflow-hidden bg-gradient-to-br from-orange-500/30 via-amber-500/20 to-orange-600/30 backdrop-blur-sm border-2 border-orange-500/30 mb-12 shadow-2xl shadow-orange-500/20"
                            >
                                {/* Glow Effect */}
                                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-orange-400/10 to-transparent animate-pulse" />
                                
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                                    <motion.div
                                        animate={{ 
                                            scale: [1, 1.1, 1],
                                            rotate: [0, 5, -5, 0]
                                        }}
                                        transition={{ 
                                            duration: 4, 
                                            repeat: Infinity 
                                        }}
                                        className="text-8xl mb-8 filter drop-shadow-2xl"
                                    >
                                        🔥
                                    </motion.div>
                                    <motion.p 
                                        animate={{ opacity: [0.8, 1, 0.8] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="text-white text-3xl font-black tracking-tight mb-3"
                                    >
                                        Forge Your Future
                                    </motion.p>
                                    <p className="text-orange-200 text-base font-medium">Building Tomorrow's Innovation Today</p>
                                </div>

                                {/* Decorative Corner Elements */}
                                <div className="absolute top-4 right-4 w-24 h-24 border-t-2 border-r-2 border-orange-400/50 rounded-tr-2xl" />
                                <div className="absolute bottom-4 left-4 w-24 h-24 border-b-2 border-l-2 border-orange-400/50 rounded-bl-2xl" />
                            </motion.div>

                            {/* Social Links with Icons */}
                            <div className="space-y-4 w-full">
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.7 }}
                                    className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-4"
                                >
                                    Connect With Us
                                </motion.p>
                                {socialLinks.map((social, index) => {
                                    const Icon = social.icon;
                                    return (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ 
                                                delay: 0.7 + index * 0.1,
                                                type: "spring"
                                            }}
                                            whileHover={{ 
                                                scale: 1.05,
                                                x: 10
                                            }}
                                            className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 group"
                                        >
                                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center group-hover:from-orange-500/30 group-hover:to-amber-500/30 transition-all">
                                                <Icon className="text-orange-400 group-hover:text-orange-300" size={24} />
                                            </div>
                                            <span className="text-gray-300 font-semibold text-lg group-hover:text-orange-300 transition-colors">
                                                {social.label}
                                            </span>
                                            <ArrowUpRight className="ml-auto text-gray-500 group-hover:text-orange-400 transition-colors" size={20} />
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, type: "spring" }}
                        className="absolute bottom-0 left-0 right-0 px-8 py-6 flex items-center justify-between border-t border-white/5 backdrop-blur-xl bg-navy-900/50"
                    >
                        <motion.button 
                            whileHover={{ scale: 1.05, x: 5 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-400/50 text-white text-sm font-bold transition-all flex items-center gap-2 group"
                        >
                            <span>BOOK A DEMO</span>
                            <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </motion.button>
                        <motion.button 
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(249, 115, 22, 0.5)" }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-sm font-bold transition-all shadow-lg shadow-orange-500/30 flex items-center gap-2"
                        >
                            <Sparkles size={16} />
                            <span>JOIN WAITLIST</span>
                        </motion.button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FullScreenMenu;
