import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Github, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit',
            hour12: true 
        });
    };

    return (
        <footer className="bg-navy-950 border-t border-navy-800 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-2xl font-black text-white tracking-tighter">Forge<span className="text-orange-500">X</span> Labs</span>
                            {/* Time Display - Kenesis Style */}
                            <div className="ml-auto">
                                <div className="text-xs text-gray-500 font-mono">
                                    {formatTime(currentTime)}
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Smart tools that see context. Built for everyone. Built for privacy.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 border border-white/10 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-all text-gray-400">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="p-2 border border-white/10 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-all text-gray-400">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="p-2 border border-white/10 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-all text-gray-400">
                                <Github size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-wider">Product</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/tools" className="hover:text-orange-500 transition-colors">Smart Tools</Link></li>
                            <li><a href="#products" className="hover:text-orange-500 transition-colors">Platform</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-wider">Company</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="#mission" className="hover:text-orange-500 transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Team</a></li>
                            <li><Link to="/careers" className="hover:text-orange-500 transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase text-sm tracking-wider">Connect</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-orange-500" />
                                <span>hello@forgexlabs.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={16} className="text-orange-500" />
                                <span>Chennai, India</span>
                            </li>
                            <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Demo</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-navy-800 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
                    <p>
                        © 2025 ForgeX Labs — All rights reserved.
                    </p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Linkedin</a>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
