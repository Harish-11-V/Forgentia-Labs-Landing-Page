import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import FullScreenMenu from './FullScreenMenu';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gradient-to-b from-white/95 to-white/80 border-b border-gray-200 py-4 shadow-sm' : 'bg-transparent py-6'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo - Left Side */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl font-black text-navy-900 tracking-tighter">Forgentia<span className="text-orange-500"> Labs</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {isHomePage && (
                            <a href="#mission" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Mission</a>
                        )}
                        <Link to="/tools" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Tools</Link>
                        {isHomePage && (
                            <a href="#ecosystem" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Ecosystem</a>
                        )}
                        {isHomePage && (
                            <a href="#team" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Team</a>
                        )}
                        <Link to="/careers" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Careers</Link>

                        <a href="#" className="px-5 py-2 rounded-full bg-navy-900 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-md hover:shadow-lg">
                            Contact Us
                        </a>
                    </div>

                    {/* Menu Button */}
                    <motion.button
                        onClick={() => setIsOpen(!isOpen)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold shadow-lg hover:shadow-xl transition-all"
                    >
                        menu
                    </motion.button>
                </div>
            </div>

            {/* Full Screen Menu */}
            <FullScreenMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </nav>
    );
};

export default Navbar;
