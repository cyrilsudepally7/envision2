"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function SectionHeader({ title, subtitle, align = "center", className }: { title: string; subtitle?: string; align?: "left" | "center"; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6 }}
      className={clsx("mb-12 md:mb-16", align === "center" && "text-center", className)}>
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
        className={clsx("w-12 h-1 bg-gradient-to-r from-envision-cyan to-envision-teal rounded-full mb-6", align === "center" && "mx-auto")} />
      <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">{title}</h2>
      {subtitle && <p className={clsx("text-envision-muted text-base md:text-lg max-w-2xl leading-relaxed", align === "center" && "mx-auto")}>{subtitle}</p>}
    </motion.div>
  );
}
