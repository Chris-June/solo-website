"use client";

import { motion } from "framer-motion";
import { Hammer, Monitor, Cpu, Sparkles } from "lucide-react";

const capabilities = [
    { title: "Brand Identity", icon: Sparkles, desc: "Visual storytelling that cuts through the noise and defines the future of your brand." },
    { title: "Interactive Dev", icon: Cpu, desc: "High-performance code matched with cinematic motion and three-dimensional depth." },
    { title: "UX Strategy", icon: Monitor, desc: "Frictionless paths to conversion designed with empathy and data-driven intelligence." },
    { title: "Rapid Build", icon: Hammer, desc: "Moving from concept to launch in weeks, not months. Momentum is the ultimate competitive edge." }
];

export function Craft() {
    return (
        <section id="the-craft" className="py-32 px-6 md:px-12 lg:px-24 bg-foreground text-background">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="mb-24 flex flex-col items-center text-center"
                >
                    <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-6">02 / The Toolkit</span>
                    <h2 className="text-5xl md:text-8xl font-heading font-black tracking-tighter max-w-4xl leading-none italic uppercase">Capabilities scaled for <br /> <span className="text-primary not-italic">visionaries.</span></h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {capabilities.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="space-y-8"
                        >
                            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center">
                                <item.icon className="text-primary w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tighter">{item.title}</h3>
                                <p className="text-white/60 font-light leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
