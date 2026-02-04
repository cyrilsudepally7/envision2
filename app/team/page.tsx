"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import TeamCard from "@/components/TeamCard";
import { executiveBoard } from "@/data/team";

export default function TeamPage() {
  return (
    <>
      <PageHero title="Executive Board" subtitle="Meet the passionate leaders driving Envision forward" size="md" />
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {executiveBoard.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 text-center">
            <div className="glass rounded-2xl p-8 md:p-12 max-w-2xl mx-auto glow-border">
              <h3 className="font-display font-semibold text-2xl text-white mb-4">Want to Join Our Team?</h3>
              <p className="text-envision-muted mb-6">Leadership positions open each semester. Become a member first and watch for application announcements.</p>
              <motion.a href="https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform"
                target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary inline-flex items-center gap-2">
                Apply for Membership
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
