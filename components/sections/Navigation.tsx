"use client";

import { motion } from "framer-motion";
import { PenTool } from "lucide-react";

export function Navigation() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-8"
        >
            <div className="flex items-center gap-3">
                <div className="bg-primary p-2 rounded-xl">
                    <PenTool className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-heading font-black tracking-tight italic">Intellisync Studio</span>
            </div>

            <div className="hidden md:flex items-center gap-10 bg-white/40 backdrop-blur-md px-8 py-3 rounded-full border border-black/5 shadow-sm">
                {["The Story", "The Craft", "The Work", "Pricing"].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                        className="text-xs uppercase tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors"
                    >
                        {item}
                    </a>
                ))}
            </div>

            <button className="px-6 py-3 bg-foreground text-background text-xs uppercase tracking-widest font-black rounded-xl hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-black/10">
                Let's Build
            </button>
        </motion.nav>
    );
}
