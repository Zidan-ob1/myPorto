'use client';

import { motion } from 'framer-motion';
import Image from 'next/image'; 
// Note: We need a placeholder for the image since we can't access the user's uploaded files directly via Image component without moving them to public.
// I will assume the user has flexible image handling or I'll use a div placeholder.

export default function About() {
    return (
       <section id="about" className="min-h-screen w-full bg-black text-white relative rounded-t-[3rem] -mt-10 py-24 px-6 md:px-12 flex items-center">
  <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 max-w-7xl mx-auto w-full items-center">

    {/* Text Content */}
    <div className="space-y-12 md:pr-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-[37px] font-medium leading-[1.25] -tracking-[0.05em] text-left max-w-[680px] initial={{ opacity: 0, y: 30 }}">
          Hi, i&apos;m <span className="text-white">Zidan</span> 
          <span className="text-[#888] font-normal"> a creative frontend developer, web designer, and UI/UX designer based in</span> <span className="text-white">Bogor, Indonesia.</span> 
          <span className="text-[#888] font-normal"> Dedicated to creating seamless digital experiences through</span> <span className="text-white">minimalist</span> 
          <span className="text-[#888] font-normal"> design principles.</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-20 md:mt-20"
      >
        <p className="text-4xl md:text-[37px] font-medium leading-[1.25] -tracking-[0.05em] text-left max-w-[680px]">
            <span className="text-[#888] font-normal">Besides coding, I love playing around with </span>
            <span className="text-white">design, editing videos, photography, and videography.</span>
            <span className="text-[#888] font-normal"> When I&apos;m not glued to my laptop, you&apos;ll probably find me gaming or working out at the gym.</span>
        </p>
    </motion.div>
    </div>

    {/* Image */}
    <div className="relative h-[500px] md:h-[650px] w-full rounded-[2.5rem] overflow-hidden bg-[#1a1a1a]">
        <Image 
            src="/images/profile-red.jpg"
            alt="Zidan Profile"
            fill
            className="object-cover"
            priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent"></div>
    </div>

  </div>
</section>
    );
}
