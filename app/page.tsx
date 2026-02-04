"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function Home() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/hero/envision-hero.png" alt="Envision at UTD Background" fill className="object-cover" priority quality={90} />
        <div className="absolute inset-0 bg-gradient-to-r from-envision-dark/95 via-envision-dark/80 to-envision-dark/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-envision-dark via-transparent to-envision-dark/50" />
      </div>

      <motion.div className="absolute inset-0 z-[1] pointer-events-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>
        <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-envision-cyan/5 to-transparent"
          animate={{ x: ["-100%", "100%"] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
      </motion.div>

      <motion.div className="absolute left-0 right-0 h-[2px] z-[2] pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), rgba(0,212,255,0.6), rgba(0,212,255,0.4), transparent)" }}
        animate={{ top: ["-10%", "110%"] }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-32">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-envision-cyan mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-envision-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-envision-cyan" />
            </span>
            UT Dallas Student Organization
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-[1.1]">
            Envision<br /><span className="text-gradient">At UTD</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-envision-light/80 text-lg md:text-xl lg:text-2xl max-w-2xl mb-10 leading-relaxed">
            Building builders. Turning data into decisions, ideas into products, and students into industry-ready innovators.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4">
            <motion.a href="https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform"
              target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="btn-primary inline-flex items-center justify-center gap-2 text-sm">
              Join Envision <ExternalLink size={16} />
            </motion.a>
            <Link href="/about">
              <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="btn-secondary inline-flex items-center justify-center gap-2 text-sm w-full sm:w-auto">
                Learn More <ArrowRight size={16} />
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0 z-10">
        <div className="h-px bg-gradient-to-r from-transparent via-envision-cyan/50 to-transparent" />
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ duration: 2, delay: 1 }}
        className="absolute bottom-20 right-20 font-mono text-xs text-envision-cyan/30 hidden lg:block">
        <div>01001001</div><div>01001110</div><div>01001110</div><div>01001111</div><div>01010110</div>
      </motion.div>
    </section>
  );
}
