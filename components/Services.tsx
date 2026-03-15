'use client';

import { motion } from 'framer-motion';


// semua funsgi harus di dalam function
export default function Services() {
    // data kata-katanya
    const words = ["Web Development", "Web Design", "UI/UX Design", "Wireframing"];
    
    // data tech tools
    const techWords = ["HTML", "CSS", "TailwindCSS", "JavaScript", "ExpressJS", "NodeJS", "SQL", "ReactJS", "Next.js"];

    return (
        <section id="skills" className="w-full bg-cream text-dark py-32 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-6xl md:text-7xl font-medium text-[#5B5B5B] mb-24 uppercase tracking-tighter"
                >
                    Services
                </motion.h2>

                {/* Service Item 1: Expertise */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 pb-12 border-b border-[#5B5B5B]/20">
                    <div className="max-w-md">
                        <h3 className="text-2xl font-medium mb-5">my expertises.</h3>
                        <p className="text-black leading-relaxed text-lg tracking-wide">
                            I focus on revolves around design and web technologies. Through every project, I strive to build engaging and memorable digital solutions that truly connect with people.
                        </p>
                    </div>
                    <div className="flex flex-col justify-center">
                        <ul className="space-y-4">
                            {words.map((word, i) => (
                                <motion.li 
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    className="text-4xl md:text-5xl font-semibold text-dark hover:text-[#5B5B5B] transition-colors cursor-default"
                                >
                                    {word}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Service Item 2: Tech Tools */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
                    <div className="max-w-md">
                        <h3 className="text-2xl font-medium mb-5">my tech tools.</h3>
                        <p className="text-black leading-relaxed text-lg tracking-wide">
                          My preferred arsenal for building modern, fast, and scalable applications. I leverage the latest frameworks and technologies to ensure every digital experience is robust and future-proof.
                        </p>
                    </div>
                    <div className="flex items-center">
                         <div className="flex flex-wrap gap-3">
                            {techWords.map((tech, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay:i * 0.01, duration: 0.2 }}
                                    whileHover={{ scale: 1.05, backgroundColor: "#2C2C2C", color: "#fff" }}
                                    className="px-6 py-3 border border-dark/30 rounded-full text-lg md:text-xl font-medium cursor-default transition-colors duration-100"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                         </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
