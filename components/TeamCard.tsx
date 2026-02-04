"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  major?: string;
  image: string;
  email?: string;
}

export default function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }} className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-5">
        <Image src={member.image} alt={member.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-envision-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.div>
      <div className="space-y-2">
        <h3 className="font-display font-semibold text-xl text-white group-hover:text-envision-cyan transition-colors">{member.name}</h3>
        <p className="text-envision-cyan text-sm font-medium">{member.role}</p>
        {member.major && <p className="text-envision-muted text-sm">{member.major}</p>}
        <motion.a href={member.email ? `mailto:${member.email}` : "mailto:envisionutd@gmail.com"} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full glass text-sm font-medium text-envision-light hover:text-envision-cyan hover:border-envision-cyan/30 transition-all">
          <Mail size={16} /> Contact
        </motion.a>
      </div>
    </motion.div>
  );
}
