"use client";

import { motion } from "framer-motion";

export function Story() {
    return (
        <section id="the-story" className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="order-2 lg:order-1 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="aspect-square bg-white rounded-[3rem] shadow-2xl shadow-black/5 overflow-hidden border border-black/5 p-12 flex flex-col justify-between"
                    >
                        <div className="space-y-4">
                            <h3 className="text-3xl font-black italic tracking-tighter">"The modern web is built on templates. I build on intention."</h3>
                            <div className="h-1 w-20 bg-primary" />
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center font-black text-2xl italic">I</div>
                            <div>
                                <p className="font-black text-xl">Intellisync Solo</p>
                                <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Designer & Engineer</p>
                            </div>
                        </div>
                    </motion.div>
                    <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/5 blur-[80px] rounded-full -z-10" />
                </div>

                <div className="order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="space-y-10"
                    >
                        <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs">01 / The Ethos</span>
                        <h2 className="text-5xl md:text-7xl font-heading font-black leading-none tracking-tighter">CRAFT OVER <br /> <span className="text-muted-foreground italic">COMMODITY.</span></h2>
                        <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed max-w-lg">
                            <p>
                                After years in the agency world, I realized that the best work happens when there's no layer of management between the problem and the solver.
                            </p>
                            <p>
                                I operate as a solo studio to maintain the purity of the craft. When you partner with Intellisync, you're not getting a junior team—you're getting a direct line to every pixel and every line of code.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
