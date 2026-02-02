"use client";

import { motion } from "framer-motion";

const projects = [
    { title: "Intellisync Alpha", category: "Brand & Interactive", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800" },
    { title: "The Flow Venture", category: "Web3 Platform", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800" },
    { title: "Vertex Systems", category: "AI Interface Design", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800" }
];

export function Work() {
    return (
        <section id="the-work" className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
                    <div className="max-w-xl">
                        <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">03 / The Output</span>
                        <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter">SELECTED <br /> <span className="text-primary italic">VENTURES.</span></h2>
                    </div>
                    <p className="max-w-xs text-muted-foreground text-sm font-light leading-relaxed">
                        A curation of partnerships where craft met scale and intention met execution.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group cursor-none"
                        >
                            <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-secondary relative">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-x-8 bottom-8 p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-all">
                                    <h4 className="text-xl font-black text-white italic">{project.title}</h4>
                                    <p className="text-[10px] uppercase tracking-widest text-white/60 font-medium mt-1">{project.category}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-24 border-t border-black/5 pt-12 flex justify-between items-center text-muted-foreground">
                    <span className="text-xs font-bold tracking-widest uppercase italic">Intellisync © 2026 Archive</span>
                    <button className="text-xs font-black uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-4">
                        View All Archives
                        <div className="w-12 h-[1px] bg-black/10 group-hover:bg-primary transition-all" />
                    </button>
                </div>
            </div>
        </section>
    );
}
