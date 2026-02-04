"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  size?: "sm" | "md" | "lg" | "full";
  className?: string;
}

export default function PageHero({ title, subtitle, children, size = "md", className }: PageHeroProps) {
  const sizeStyles = { sm: "min-h-[40vh] pt-32 pb-16", md: "min-h-[60vh] pt-40 pb-20", lg: "min-h-[80vh] pt-40 pb-24", full: "min-h-screen pt-32" };

  return (
    <section className={clsx("relative flex flex-col items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden", sizeStyles[size], className)}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-envision-cyan/5 via-envision-teal/10 to-envision-cyan/5 blur-3xl rounded-full" />
      </div>
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8 }} className="w-20 h-px bg-gradient-to-r from-transparent via-envision-cyan to-transparent mx-auto mb-8" />
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6">
          <span className="text-gradient">{title}</span>
        </motion.h1>
        {subtitle && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-envision-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">{subtitle}</motion.p>
        )}
        {children && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-10">{children}</motion.div>}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-envision-cyan/30 to-transparent" />
    </section>
  );
}
