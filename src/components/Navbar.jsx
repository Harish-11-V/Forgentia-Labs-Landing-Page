import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-gray-200 py-4 shadow-sm' : 'bg-transparent py-6'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-navy-900 tracking-tighter">Forge<span className="text-orange-500">X</span> Labs</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#mission" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Mission</a>
                        <a href="#products" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Products</a>
                        <a href="#ecosystem" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Ecosystem</a>
                        <a href="#team" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Team</a>

                        <a href="#" className="px-5 py-2 rounded-full bg-navy-900 text-white text-sm font-medium hover:bg-orange-600 transition-all shadow-md hover:shadow-lg">
                            Contact Us
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-navy-900"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200"
                    >
                        <div className="px-4 py-6 space-y-4 flex flex-col items-center">
                            <a href="#mission" className="text-lg font-medium text-navy-900" onClick={() => setIsOpen(false)}>Mission</a>
                            <a href="#products" className="text-lg font-medium text-navy-900" onClick={() => setIsOpen(false)}>Products</a>
                            <a href="#ecosystem" className="text-lg font-medium text-navy-900" onClick={() => setIsOpen(false)}>Ecosystem</a>
                            <a href="#team" className="text-lg font-medium text-navy-900" onClick={() => setIsOpen(false)}>Team</a>
                            <a href="#" className="text-lg font-medium text-orange-500" onClick={() => setIsOpen(false)}>Contact Us</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
