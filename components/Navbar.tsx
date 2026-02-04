"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Team" },
  { href: "/events", label: "Events" },
  { href: "/membership", label: "Membership" },
  { href: "/competitions", label: "Competitions" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="relative z-50 flex items-center gap-3 group">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative w-12 h-12 sm:w-14 sm:h-14">
            <Image src="/brand/envision-logo.png" alt="Envision at UTD" fill className="object-contain" priority />
          </motion.div>
          <span className="hidden sm:block font-display font-bold text-lg text-white group-hover:text-envision-cyan transition-colors">
            Envision
          </span>
        </Link>

        <div className="hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="glass rounded-full px-2 py-2 glow-border"
            style={{ boxShadow: scrolled ? "0 8px 32px rgba(0,212,255,0.1)" : "0 4px 24px rgba(0,212,255,0.05)" }}
          >
            <ul className="flex items-center gap-1">
              {navLinks.map((link, i) => (
                <motion.li key={link.href} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i + 0.3 }}>
                  <Link href={link.href} className="relative px-4 py-2 text-sm font-medium text-envision-light/80 hover:text-white transition-colors rounded-full hover:bg-white/5 block">
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="hidden lg:block">
          <Link href="https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform" target="_blank" rel="noopener noreferrer" className="btn-primary text-xs">
            Join Envision
          </Link>
        </motion.div>

        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden relative z-50 p-2 text-white hover:text-envision-cyan transition-colors" aria-label="Toggle menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
            className="lg:hidden absolute top-full left-4 right-4 mt-2 glass-strong rounded-2xl overflow-hidden">
            <ul className="flex flex-col p-4">
              {navLinks.map((link, i) => (
                <motion.li key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link href={link.href} onClick={() => setIsOpen(false)} className="block px-4 py-3 text-envision-light hover:text-envision-cyan hover:bg-white/5 rounded-lg transition-colors font-medium">
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-4 pt-4 border-t border-white/10">
                <Link href="https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="btn-primary block text-center text-sm">
                  Join Envision
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
