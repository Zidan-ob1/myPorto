'use client';

import { motion } from 'framer-motion';

export default function Projects() {
    return (
        <section id="works" className="w-full bg-[#222222] text-cream py-32 px-6 md:px-12 rounded-t-[3rem] -mt-10 relative z-10">
            
           <div className="max-w-7xl mx-auto relative">

            <div className="blur-xl pointer-events-none opacity-50 ">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-6xl md:text-7xl font-medium  text-center mb-24 uppercase tracking-tight"
                >
                    Works
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 place-items-center">
                    {/* Company A */}
                    {/* Company A */}
                    <div className="flex flex-col gap-4 w-full max-w-[500px] group">
                        <motion.div
                            whileHover={{ scale: 0.98 }}
                            className="w-full aspect-[4/3] bg-white rounded-[10px] p-6 relative"
                        >
                            {/* Image Placeholder */}
                            <div className="absolute inset-0 bg-[#e0e0e0] group-hover:bg-[#d0d0d0] transition-colors rounded-[10px]"></div>
                        </motion.div>
                        <div className="text-left">
                            <h3 className="text-xl font-medium text-[#BBB] mb-1">Company A</h3>
                            <p className="text-2xl font-bold text-white">Toko Buah Mak Eyao</p>
                        </div>
                    </div>

                    {/* Company B */}
                    {/* Company B */}
                    <div className="flex flex-col gap-4 w-full max-w-[500px] group">
                        <motion.div
                            whileHover={{ scale: 0.98 }}
                            className="w-full aspect-[16/9] bg-white rounded-[10px] p-6 relative"
                        >
                            <div className="absolute inset-0 bg-[#e0e0e0] group-hover:bg-[#d0d0d0] transition-colors rounded-[10px]"></div>
                        </motion.div>
                        <div className="text-left">
                            <h3 className="text-xl font-medium text-[#BBB] mb-1">Company B</h3>
                            <p className="text-2xl font-bold text-white">Investment Golden Hours</p>
                        </div>
                    </div>

                    {/* Company D */}
                    {/* Company D */}
                    <div className="flex flex-col gap-4 w-full max-w-[500px] group">
                        <motion.div
                            whileHover={{ scale: 0.98 }}
                            className="w-full aspect-[16/9] bg-white rounded-[10px] p-6 relative"
                        >
                            <div className="absolute inset-0 bg-[#e0e0e0] group-hover:bg-[#d0d0d0] transition-colors rounded-[10px]"></div>
                        </motion.div>
                        <div className="text-left">
                            <h3 className="text-xl font-medium text-[#BBB] mb-1">Company D</h3>
                            <p className="text-2xl font-bold text-white">Telecommunication</p>
                        </div>
                    </div>

                    {/* Company C */}
                    {/* Company C */}
                    <div className="flex flex-col gap-4 w-full max-w-[400px] group">
                        <motion.div
                            whileHover={{ scale: 0.98 }}
                            className="w-full aspect-[3/4] bg-white rounded-[10px] p-6 relative"
                        >
                            <div className="absolute inset-0 bg-[#e0e0e0] group-hover:bg-[#d0d0d0] transition-colors rounded-[10px]"></div>
                        </motion.div>
                        <div className="text-left">
                            <h3 className="text-xl font-medium text-[#BBB] mb-1">Company C</h3>
                            <p className="text-2xl font-bold text-white">Telecommunication</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter drop-shadow-2xl">
                        Coming Soon
                    </h2>
                    
            </div>

           </div> 
        </section>
    );
}
