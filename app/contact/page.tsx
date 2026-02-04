"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Instagram,
  Linkedin,
  ExternalLink,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";

const socialLinks = [
  {
    href: "mailto:envisionutd@gmail.com",
    icon: Mail,
    label: "Email",
    value: "envisionutd@gmail.com",
    color: "from-blue-500 to-cyan-500",
  },
  {
    href: "https://www.instagram.com/envisionutd/",
    icon: Instagram,
    label: "Instagram",
    value: "@envisionutd",
    color: "from-purple-500 to-pink-500",
  },
  {
    href: "https://www.linkedin.com/company/envisionutd/",
    icon: Linkedin,
    label: "LinkedIn",
    value: "Envision UTD",
    color: "from-blue-600 to-blue-400",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Have questions? We'd love to hear from you."
        size="md"
      />

      <section className="section-padding">
        <div className="max-w-2xl mx-auto">
          {/* Get In Touch Panel - Centered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false}>
              <div className="text-center mb-8">
                <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
                  Get in Touch
                </h2>
                <p className="text-envision-muted leading-relaxed max-w-md mx-auto">
                  Whether you have questions about membership, want to partner
                  with us, or just want to say hello, reach out through any of
                  our channels below.
                </p>
              </div>

              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={
                      social.href.startsWith("mailto") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center gap-4 p-4 rounded-xl glass hover:border-envision-cyan/30 transition-all group"
                  >
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-br ${social.color}`}
                    >
                      <social.icon size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-envision-muted text-xs uppercase tracking-wider mb-1">
                        {social.label}
                      </div>
                      <div className="text-white font-medium group-hover:text-envision-cyan transition-colors">
                        {social.value}
                      </div>
                    </div>
                    {!social.href.startsWith("mailto") && (
                      <ExternalLink
                        size={16}
                        className="text-envision-muted group-hover:text-envision-cyan transition-colors"
                      />
                    )}
                  </motion.a>
                ))}
              </div>

              {/* Office hours note */}
              <div className="mt-8 pt-6 border-t border-white/10 text-center">
                <p className="text-envision-muted text-sm">
                  <span className="text-envision-cyan">Office Hours:</span>{" "}
                  We&apos;re most active during the academic year. Expect
                  responses within 24–48 hours.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </>
  );
}
