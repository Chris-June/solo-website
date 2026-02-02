"use client";

import { motion } from "framer-motion";

export function Contact() {
    return (
        <section id="contact" className="py-40 px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <span className="text-primary tracking-[0.4em] uppercase text-xs font-bold block italic">Let's talk scale.</span>
                    <h2 className="text-6xl md:text-9xl font-heading font-black tracking-tighter italic leading-none">THE STUDIO IS <span className="text-primary not-italic">OPEN.</span></h2>
                    <p className="max-w-xl mx-auto text-xl text-muted-foreground font-light leading-relaxed">
                        I take on exactly two new ventures per quarter to ensure every pixel gets the intention it deserves. Currently booking for Q2.
                    </p>

                    <div className="pt-12 flex flex-col items-center gap-12">
                        <a
                            href="mailto:hello@intellisync.studio"
                            className="text-3xl md:text-5xl font-heading font-black border-b-4 border-primary/20 hover:border-primary transition-all pb-4 text-foreground italic flex items-center gap-4 group"
                        >
                            hello@intellisync.studio
                            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform">
                                <span className="text-white text-2xl font-black">→</span>
                            </div>
                        </a>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-24 border-t border-black/5 w-full text-center">
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-black mb-4 opacity-40 italic">Digital Base</h4>
                                <p className="text-sm font-bold uppercase tracking-tight">London, UK</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-black mb-4 opacity-40 italic">Availability</h4>
                                <p className="text-sm font-bold uppercase tracking-tight">Q2 2026</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-black mb-4 opacity-40 italic">Social</h4>
                                <p className="text-sm font-bold uppercase tracking-tight">@itlsync_studio</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-black mb-4 opacity-40 italic">Status</h4>
                                <p className="text-sm font-bold uppercase tracking-tight text-green-600">Active Sync</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <footer className="mt-40 pt-12 border-t border-black/5 w-full flex flex-col md:flex-row justify-between items-center gap-8 opacity-20 italic">
                    <span className="text-[10px] tracking-[0.4em] uppercase font-black">Intellisync Solo Studio © 2026</span>
                    <div className="flex gap-8 text-[10px] tracking-[0.4em] uppercase font-black">
                        <span>Crafted with Intention</span>
                        <span>London Base</span>
                    </div>
                </footer>
            </div>
        </section>
    );
}
