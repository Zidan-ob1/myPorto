'use client';

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latestVal) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latestVal > previous && latestVal > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <>
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-6 md:px-12"
        >
            {/* Logo */}
            <div className="text-2xl font-semibold tracking-normal mix-blend-difference text-[#bfbfbe]">
                Dan.
            </div>

            <div className="hidden md:flex items-center gap-6">
                <div className="flex items-center bg-[#E5E5E5] px-6 py-3 rounded-full gap-8 shadow-sm">
                    {["ABOUT", "SKILLS", "WORKS"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-xs font-semibold tracking-widest text-[#555] hover:text-black transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </div>
                {/* Blue Accent */}
                <div className="w-1.5 h-6 bg-[#3043B7] rounded-full"></div>
            </div>

            {/* Mobile Menu Trigger */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden z-50 relative group w-10 block cursor-pointer"
            >
                <div className="relative w-10 h-[34px] m-auto">
                    {/* Top Bar */}
                    <span 
                        className={`absolute left-0 right-0 h-1 bg-white mix-blend-difference rounded-full transition-all duration-300 ease-[cubic-bezier(0.5,-0.35,0.35,1.5)] ${isOpen ? "bottom-[calc(50%-13px)] mb-[13px] rotate-45 delay-[100ms]" : "bottom-[calc(50%+13px)] delay-[350ms]"}`}
                    ></span>
                    
                    {/* Middle Bar */}
                    <span 
                        className={`absolute left-0 right-0 h-1 bg-white mix-blend-difference rounded-full transition-all duration-300 ${isOpen ? "top-[calc(50%+11px)] opacity-0 duration-300" : "top-[calc(50%-2px)] opacity-100 delay-[450ms]"}`}
                    ></span>
                    
                    {/* Bottom Bar */}
                    <span 
                        className={`absolute left-0 right-0 h-1 bg-white mix-blend-difference rounded-full transition-all duration-300 ease-[cubic-bezier(0.5,-0.35,0.35,1.5)] ${isOpen ? "top-[calc(50%-2px)] -rotate-45 delay-[450ms]" : "top-[calc(50%+13px)]"}`}
                    ></span>
                </div>
            </button>
        </motion.nav>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: "-100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: "-100%" }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 bg-[#222] z-40 flex flex-col items-center justify-center"
                >
                    <div className="flex flex-col gap-8 text-center">
                        {["ABOUT", "SKILLS", "WORKS"].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setIsOpen(false)}
                                className="text-5xl font-medium text-cream hover:text-[#888] transition-colors tracking-tighter"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
        </>
    );
}
