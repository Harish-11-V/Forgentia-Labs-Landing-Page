import React from 'react';
import { Twitter, Linkedin, Github, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-navy-950 border-t border-navy-800 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-black text-white mb-6 block tracking-tighter">Forge<span className="text-orange-500">X</span> Labs</span>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Empowering the next generation of builders, creators, and leaders with AI tools designed for impact.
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
                        <h4 className="font-bold text-white mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-orange-500 transition-colors">ResuForgeX</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Pipeline</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Roadmap</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Mission</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a> <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded ml-2">Hiring</span></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Contact</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-orange-500" />
                                <span>hello@forgexlabs.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={16} className="text-orange-500" />
                                <span>Chennai, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-navy-800 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
                    <p>
                        © 2025 ForgeX Labs Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
