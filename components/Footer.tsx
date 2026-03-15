'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function Footer() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <footer className="w-full bg-cream text-dark py-24 pb-0 px-6 md:px-12 relative overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start mb-32 gap-12">

                {/* Left Side */}
                <div className="space-y-6">
                    <h2 className="text-5xl md:text-6xl font-medium tracking-tight">Reach Me</h2>
                    <button 
                        onClick={() => setIsOpen(true)}
                        className="bg-[#Ddd] px-8 py-3 rounded-full text-sm font-medium tracking-widest hover:bg-[#323232] hover:text-white transition-colors cursor-pointer duration-300"
                    >
                        GET IN TOUCH.
                    </button>
                </div>

                {/* Right Side */}
                <div className="flex gap-16 md:gap-32">
                    <div>
                        <h3 className="font-semibold mb-4">Contact Me</h3>
                        <p className="text-[#666] mb-1">zidanewibowo08@gmail.com</p>
                        <p className="text-[#666]">+6285942153032</p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4">Follow Me</h3>
                        <p className="text-[#666] mb-1 cursor-pointer hover:text-dark">Instagram</p>
                        <p className="text-[#666] cursor-pointer hover:text-dark">LinkedIn</p>
                    </div>
                </div>
            </div>

            {/* Big Text Bottom */}
            <div className="w-full text-center">
                <h1 className="text-[35vw] font-semibold leading-[0.75] text-[#D8D8D6] tracking-tight mix-blend-multiply opacity-50">
                    Dan.
                </h1>
            </div>

            {/* Slide-Up Bottom Sheet */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black z-40"
                        />
                        
                        {/* Sheet */}
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-[2rem] p-8 md:p-12 shadow-2xl min-h-[50vh]"
                        >
                            <div className="max-w-3xl mx-auto relative h-full">
                                {/* Header */}
                                <div className="flex justify-between items-center mb-8">
                                    <h3 className="text-3xl font-medium tracking-tight">Let's work together</h3>
                                    <button 
                                        onClick={() => setIsOpen(false)}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                {/* Form */}
                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-sm font-medium text-gray-600">Name</label>
                                            <input 
                                                id="name"
                                                type="text" 
                                                placeholder="Your name"
                                                className="w-full bg-[#f5f5f5] border-none rounded-xl p-4 focus:ring-2 focus:ring-dark/20 transition-all outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-medium text-gray-600">Email</label>
                                            <input 
                                                id="email"
                                                type="email" 
                                                placeholder="Your email"
                                                className="w-full bg-[#f5f5f5] border-none rounded-xl p-4 focus:ring-2 focus:ring-dark/20 transition-all outline-none"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium text-gray-600">Message</label>
                                        <textarea 
                                            id="message"
                                            rows={4}
                                            placeholder="Tell me about your project..."
                                            className="w-full bg-[#f5f5f5] border-none rounded-xl p-4 focus:ring-2 focus:ring-dark/20 transition-all outline-none resize-none"
                                        />
                                    </div>

                                    <div className="pt-4">
                                        <button 
                                            type="submit"
                                            className="bg-dark text-white text-cream px-8 py-4 rounded-xl font-medium tracking-wide hover:opacity-90 transition-opacity w-full md:w-auto cursor-pointer"
                                        >
                                            Send Message
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </footer>
    );
}
