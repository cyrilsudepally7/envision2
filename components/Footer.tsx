"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail, ExternalLink } from "lucide-react";

const socialLinks = [
  { href: "https://www.instagram.com/envisionutd/", icon: Instagram, label: "Instagram" },
  { href: "https://www.linkedin.com/company/envisionutd/", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:envisionutd@gmail.com", icon: Mail, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-envision-cyan/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12">
                <Image src="/brand/envision-logo.png" alt="Envision at UTD" fill className="object-contain" />
              </div>
              <span className="font-display font-bold text-xl text-white">Envision</span>
            </Link>
            <p className="text-envision-muted text-sm leading-relaxed max-w-md mb-6">
              A student organization at the University of Texas at Dallas dedicated to building a community for data visualization enthusiasts to share resources, ideas, and improve how data visualization is being used around the world.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((s) => (
                <motion.a key={s.label} href={s.href} target={s.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-full glass hover:bg-envision-cyan/10 hover:border-envision-cyan/30 transition-all group" aria-label={s.label}>
                  <s.icon size={20} className="text-envision-muted group-hover:text-envision-cyan transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h3 className="font-display font-semibold text-white mb-6 text-sm uppercase tracking-wider">Navigate</h3>
            <ul className="space-y-3">
              {[{ href: "/about", label: "About Us" }, { href: "/team", label: "Our Team" }, { href: "/events", label: "Events" }, { href: "/membership", label: "Membership" }].map((l) => (
                <li key={l.href}><Link href={l.href} className="text-envision-muted hover:text-envision-cyan transition-colors text-sm">{l.label}</Link></li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="font-display font-semibold text-white mb-6 text-sm uppercase tracking-wider">Engage</h3>
            <ul className="space-y-3">
              <li><Link href="/competitions" className="text-envision-muted hover:text-envision-cyan transition-colors text-sm">Competitions</Link></li>
              <li><Link href="/contact" className="text-envision-muted hover:text-envision-cyan transition-colors text-sm">Contact</Link></li>
              <li><a href="https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform" target="_blank" rel="noopener noreferrer" className="text-envision-muted hover:text-envision-cyan transition-colors text-sm inline-flex items-center gap-1">Join Us <ExternalLink size={12} /></a></li>
            </ul>
          </motion.div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-envision-muted text-xs">© {new Date().getFullYear()} Envision at UTD. All rights reserved.</p>
          <p className="text-envision-muted text-xs">University of Texas at Dallas</p>
        </div>
      </div>
    </footer>
  );
}
