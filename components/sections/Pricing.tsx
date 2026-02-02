"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function Pricing() {
    return (
        <section id="pricing" className="py-32 px-6 md:px-12 lg:px-24 bg-secondary/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">04 / The Investment</span>
                    <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter italic">HOW WE <span className="text-primary not-italic uppercase">ENGAGE.</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {[
                        {
                            tier: "The Launchpad",
                            price: "$5k",
                            desc: "Rapid mvp build for early founders.",
                            features: ["Interactive Prototype", "Brand Foundation", "3-Week Deployment", "Direct Studio Access"]
                        },
                        {
                            tier: "The Full Stack",
                            price: "$12k",
                            desc: "Comprehensive digital infrastructure.",
                            features: ["Full Visual Identity", "Custom 3D Scene / Shaders", "End-to-end Development", "Growth Optimization"]
                        }
                    ].map((item, i) => (
                        <motion.div
                            key={item.tier}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-background p-12 rounded-[3.5rem] border border-black/5 hover:border-primary/20 transition-all group flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex justify-between items-start mb-8">
                                    <h3 className="text-3xl font-black italic tracking-tighter uppercase">{item.tier}</h3>
                                    <span className="text-4xl font-black text-primary">{item.price}<span className="text-sm align-top opacity-40 ml-1">+</span></span>
                                </div>
                                <p className="text-muted-foreground font-light mb-12">
                                    {item.desc}
                                </p>
                                <ul className="space-y-6">
                                    {item.features.map(f => (
                                        <li key={f} className="flex items-center gap-4 text-xs font-bold tracking-wider uppercase">
                                            <div className="bg-primary/10 p-1 rounded-md">
                                                <Check className="text-primary w-3 h-3" />
                                            </div>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <button className="mt-16 w-full py-5 bg-foreground text-background rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary transition-colors">
                                Start Initial Sync
                            </button>
                        </motion.div>
                    ))}
                </div>

                <p className="mt-16 text-center text-xs text-muted-foreground opacity-60 font-medium">Looking for a long-term advisor? <span className="text-primary cursor-pointer hover:underline">Retain the Studio.</span></p>
            </div>
        </section>
    );
}
