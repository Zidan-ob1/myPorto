'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const words = ["Creativity", "Optimizing", "Innovation"];

export default function Hero() {
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 100], [1, 0]);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 3000); // Change word every 3 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="h-screen w-full flex flex-col justify-center px-6 md:px-12 relative pt-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full max-w-7xl mx-auto items-center">

                {/* Main Heading Area */}
                <div className="md:col-span-7 flex flex-col">
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-[15vw] md:text-[8vw] leading-[0.85] font-medium -tracking-[0.09em] text-dark"
                    >
                        Web<br />
                        Developer
                    </motion.h1>

                    <div className="h-10 md:h-14 mt-4 relative w-full overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={words[index]}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="text-2xl md:text-4xl font-medium tracking-[0.01em] text-[#555] uppercase absolute top-0 left-2"
                            >
                                {words[index]}
                            </motion.span>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Description Side */}
                <div className="md:col-span-5 flex flex-col justify-end h-full pb-4">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="text-lg md:text-[1.8rem] leading-none text-black max-w-md ml-auto"
                    >
                        Through purposeful design, efficient code, and attention to every detail, I help ambitious brands create meaningful connections in the digital space.
                    </motion.p>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                style={{ opacity }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute text-xl bottom-15 left-7 md:left-12 font-medium tracking-tighter"
            >
                scroll down
            </motion.div>
        </section>
    );
}
