import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, X, Home, Check, AlertCircle } from 'lucide-react';

const Careers = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        position: '',
        experience: '',
        linkedIn: '',
        portfolio: '',
        coverLetter: '',
        resume: null
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const positions = [
        'Frontend Developer',
        'Backend Developer',
        'Full Stack Developer',
        'UI/UX Designer',
        'Product Manager',
        'DevOps Engineer',
        'Data Scientist',
        'Marketing Specialist',
        'Other'
    ];

    const experienceLevels = [
        'Fresher (0-1 years)',
        'Junior (1-3 years)',
        'Mid-Level (3-5 years)',
        'Senior (5-8 years)',
        'Lead (8+ years)'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                setErrors(prev => ({ ...prev, resume: 'Please upload a PDF or Word document' }));
                return;
            }
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, resume: 'File size should not exceed 5MB' }));
                return;
            }
            setFormData(prev => ({ ...prev, resume: file }));
            setErrors(prev => ({ ...prev, resume: '' }));
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                setErrors(prev => ({ ...prev, resume: 'Please upload a PDF or Word document' }));
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, resume: 'File size should not exceed 5MB' }));
                return;
            }
            setFormData(prev => ({ ...prev, resume: file }));
            setErrors(prev => ({ ...prev, resume: '' }));
        }
    };

    const removeFile = () => {
        setFormData(prev => ({ ...prev, resume: null }));
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
        }
        
        if (!formData.position) newErrors.position = 'Please select a position';
        if (!formData.experience) newErrors.experience = 'Please select experience level';
        if (!formData.resume) newErrors.resume = 'Resume is required';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            // Here you would typically send the data to your backend
            console.log('Form submitted:', formData);
            setSubmitted(true);
            
            // Reset form after 3 seconds
            setTimeout(() => {
                setSubmitted(false);
                setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    position: '',
                    experience: '',
                    linkedIn: '',
                    portfolio: '',
                    coverLetter: '',
                    resume: null
                });
            }, 3000);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-orange-50 pt-24 pb-16 relative overflow-hidden">
            {/* Animated Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.25, 0.15],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-20 right-10 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.1, 0.2, 0.1],
                        rotate: [0, -90, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                    className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                />
                
                {/* Grid pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
            </div>

            {/* Back Button */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 relative z-10">
                <Link to="/" className="inline-flex items-center gap-2 text-navy-900 hover:text-orange-500 transition-colors bg-white shadow-lg px-4 py-2 rounded-full font-medium">
                    <Home size={18} />
                    <span className="text-sm">Back to Home</span>
                </Link>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block mb-4"
                    >
                        <span className="px-6 py-2 bg-orange-500/10 text-orange-600 rounded-full text-sm font-bold border-2 border-orange-500/20">
                            🚀 We're Hiring!
                        </span>
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-black text-navy-900 mb-6 leading-tight">
                        Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Forgentia Labs</span>
                    </h1>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
                        Be part of our mission to build the future of work. We're looking for passionate individuals to join our growing team.
                    </p>
                </motion.div>

                {/* Success Message */}
                {submitted && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8 p-8 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500/30 rounded-3xl flex items-center gap-4 shadow-xl"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
                        >
                            <Check size={32} className="text-white" />
                        </motion.div>
                        <div>
                            <h3 className="text-navy-900 font-black text-2xl mb-1">Application Submitted!</h3>
                            <p className="text-gray-600 text-lg">We'll review your application and get back to you soon.</p>
                        </div>
                    </motion.div>
                )}

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white backdrop-blur-xl rounded-3xl border-2 border-gray-200 p-8 md:p-12 shadow-2xl"
                >
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Full Name */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <label htmlFor="fullName" className="block text-navy-900 font-bold mb-3 text-lg">
                                Full Name <span className="text-orange-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-lg"
                                placeholder="Enter your full name"
                            />
                            {errors.fullName && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-3 text-sm text-red-500 flex items-center gap-2 font-medium"
                                >
                                    <AlertCircle size={16} /> {errors.fullName}
                                </motion.p>
                            )}
                        </motion.div>

                        {/* Email & Phone */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <label htmlFor="email" className="block text-navy-900 font-bold mb-3 text-lg">
                                    Email Address <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-lg"
                                    placeholder="your.email@example.com"
                                />
                                {errors.email && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-3 text-sm text-red-500 flex items-center gap-2 font-medium"
                                    >
                                        <AlertCircle size={16} /> {errors.email}
                                    </motion.p>
                                )}
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <label htmlFor="phone" className="block text-navy-900 font-bold mb-3 text-lg">
                                    Phone Number <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-lg"
                                    placeholder="+91 98765 43210"
                                />
                                {errors.phone && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-3 text-sm text-red-500 flex items-center gap-2 font-medium"
                                    >
                                        <AlertCircle size={16} /> {errors.phone}
                                    </motion.p>
                                )}
                            </motion.div>
                        </div>

                        {/* Position & Experience */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <label htmlFor="position" className="block text-navy-900 font-bold mb-3 text-lg">
                                    Position <span className="text-orange-500">*</span>
                                </label>
                                <select
                                    id="position"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-lg appearance-none cursor-pointer"
                                    style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 1rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
                                >
                                    <option value="">Select a position</option>
                                    {positions.map(pos => (
                                        <option key={pos} value={pos}>{pos}</option>
                                    ))}
                                </select>
                                {errors.position && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-3 text-sm text-red-500 flex items-center gap-2 font-medium"
                                    >
                                        <AlertCircle size={16} /> {errors.position}
                                    </motion.p>
                                )}
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 }}
                            >
                                <label htmlFor="experience" className="block text-navy-900 font-bold mb-3 text-lg">
                                    Experience Level <span className="text-orange-500">*</span>
                                </label>
                                <select
                                    id="experience"
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-lg appearance-none cursor-pointer"
                                    style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 1rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
                                >
                                    <option value="">Select experience level</option>
                                    {experienceLevels.map(level => (
                                        <option key={level} value={level}>{level}</option>
                                    ))}
                                </select>
                                {errors.experience && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-3 text-sm text-red-500 flex items-center gap-2 font-medium"
                                    >
                                        <AlertCircle size={16} /> {errors.experience}
                                    </motion.p>
                                )}
                            </motion.div>
                        </div>

                        {/* LinkedIn & Portfolio */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8 }}
                            >
                                <label htmlFor="linkedIn" className="block text-navy-900 font-bold mb-3 text-lg">
                                    LinkedIn Profile
                                </label>
                                <input
                                    type="url"
                                    id="linkedIn"
                                    name="linkedIn"
                                    value={formData.linkedIn}
                                    onChange={handleChange}
                                    className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-lg"
                                    placeholder="https://linkedin.com/in/yourprofile"
                                />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.9 }}
                            >
                                <label htmlFor="portfolio" className="block text-navy-900 font-bold mb-3 text-lg">
                                    Portfolio/Website
                                </label>
                                <input
                                    type="url"
                                    id="portfolio"
                                    name="portfolio"
                                    value={formData.portfolio}
                                    onChange={handleChange}
                                    className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-lg"
                                    placeholder="https://yourportfolio.com"
                                />
                            </motion.div>
                        </div>

                        {/* Resume Upload */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.0 }}
                        >
                            <label className="block text-navy-900 font-bold mb-3 text-lg">
                                Resume <span className="text-orange-500">*</span>
                            </label>
                            <div
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                className={`relative border-2 border-dashed rounded-2xl p-10 transition-all duration-300 ${
                                    dragActive 
                                        ? 'border-orange-500 bg-orange-50 scale-105 shadow-lg shadow-orange-500/20' 
                                        : 'border-gray-300 bg-gray-50 hover:border-orange-400 hover:shadow-md'
                                }`}
                            >
                                <input
                                    type="file"
                                    id="resume"
                                    onChange={handleFileChange}
                                    accept=".pdf,.doc,.docx"
                                    className="hidden"
                                />
                                
                                {!formData.resume ? (
                                    <label htmlFor="resume" className="cursor-pointer flex flex-col items-center group">
                                        <motion.div 
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center mb-5 shadow-lg group-hover:shadow-xl group-hover:from-orange-200 group-hover:to-amber-200 transition-all"
                                        >
                                            <Upload size={32} className="text-orange-500" />
                                        </motion.div>
                                        <p className="text-navy-900 font-bold mb-2 text-lg group-hover:text-orange-500 transition-colors">Drop your resume here or click to browse</p>
                                        <p className="text-gray-500 text-sm">PDF or Word document (Max 5MB)</p>
                                    </label>
                                ) : (
                                    <motion.div 
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: "spring", stiffness: 200 }}
                                        className="relative"
                                    >
                                        <div className="flex items-center justify-between p-6 bg-white rounded-xl border-2 border-green-200 shadow-lg">
                                            <div className="flex items-center gap-4">
                                                <motion.div 
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ delay: 0.2, type: "spring" }}
                                                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center shadow-md"
                                                >
                                                    <Check size={24} className="text-green-600" />
                                                </motion.div>
                                                <div>
                                                    <p className="text-navy-900 font-bold text-lg">{formData.resume.name}</p>
                                                    <p className="text-gray-500 text-sm mt-1">
                                                        {(formData.resume.size / 1024 / 1024).toFixed(2)} MB • Uploaded successfully
                                                    </p>
                                                </div>
                                            </div>
                                            <motion.button
                                                type="button"
                                                onClick={removeFile}
                                                whileHover={{ scale: 1.1, rotate: 90 }}
                                                whileTap={{ scale: 0.9 }}
                                                className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 transition-colors shadow-md"
                                            >
                                                <X size={20} className="text-red-500" />
                                            </motion.button>
                                        </div>
                                        
                                        {/* Success Animation */}
                                        <motion.div
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
                                            transition={{ duration: 1, times: [0, 0.5, 1] }}
                                            className="absolute inset-0 rounded-xl border-4 border-green-400 pointer-events-none"
                                        />
                                    </motion.div>
                                )}
                            </div>
                            {errors.resume && (
                                <motion.p 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="mt-2 text-sm text-red-500 flex items-center gap-1"
                                >
                                    <AlertCircle size={14} /> {errors.resume}
                                </motion.p>
                            )}
                        </motion.div>

                        {/* Cover Letter */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.1 }}
                        >
                            <label htmlFor="coverLetter" className="block text-navy-900 font-bold mb-3 text-lg">
                                Cover Letter / Why do you want to join us?
                            </label>
                            <textarea
                                id="coverLetter"
                                name="coverLetter"
                                value={formData.coverLetter}
                                onChange={handleChange}
                                rows="6"
                                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-navy-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all resize-none text-lg"
                                placeholder="Tell us why you'd be a great fit for Forgentia Labs..."
                            ></textarea>
                        </motion.div>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2 }}
                            whileHover={{ scale: 1.02, boxShadow: "0 20px 50px rgba(249, 115, 22, 0.3)" }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-2xl text-lg shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all"
                        >
                            Submit Application
                        </motion.button>

                        <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.3 }}
                            className="text-center text-gray-500 text-sm"
                        >
                            By submitting this form, you agree to our Terms of Service and Privacy Policy
                        </motion.p>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Careers;
