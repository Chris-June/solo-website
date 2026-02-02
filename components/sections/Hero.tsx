"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24">
            <div className="max-w-5xl mx-auto md:mx-0 z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="mb-6 flex items-center gap-4"
                >
                    <div className="h-[2px] w-8 bg-primary" />
                    <span className="text-primary uppercase tracking-[0.4em] text-[10px] font-black">SOLO STUDIO & CRAFT</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-7xl md:text-9xl font-heading font-black tracking-tighter leading-[0.8] mb-10"
                >
                    INTENTIONAL <br />
                    <span className="text-primary italic">DIGITAL</span> BRANDS.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="max-w-xl text-xl md:text-2xl text-muted-foreground leading-relaxed font-light"
                >
                    I build end-to-end digital solutions for visionary founders who value craft over templates and momentum over bureaucracy. One partner, zero fluff.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 flex gap-6 items-center"
                >
                    <div className="flex -space-x-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-secondary" />
                        ))}
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground opacity-60 italic">Partnered with 40+ Founders</span>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 right-12 flex flex-col items-end gap-3 opacity-20"
            >
                <div className="w-[1px] h-20 bg-foreground" />
                <span className="text-[10px] uppercase tracking-[1em] rotate-180" style={{ writingMode: 'vertical-rl' }}>SCROLL</span>
            </motion.div>
        </section>
    );
}
