"use client";

import { motion } from "framer-motion";
import { Trophy, Users, Zap, Target, Medal, Instagram, ExternalLink, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";

const features = [
  { icon: Target, title: "Multiple Tracks", description: "Data analytics, product strategy, business case, and tech innovation tracks designed to match your interests and skills." },
  { icon: Trophy, title: "Exciting Prizes", description: "Cash prizes, internship referrals, exclusive networking opportunities, and recognition that stands out on your resume." },
  { icon: Users, title: "Team Formation", description: "Find your perfect team through our matching system or bring your own squad. We help you connect with complementary talents." },
  { icon: Zap, title: "Expert Mentorship", description: "Each team gets access to industry mentors who provide guidance, feedback, and insider perspectives throughout the competition." },
];

export default function CompetitionsPage() {
  return (
    <>
      <PageHero title="Competitions" subtitle="Where talent meets opportunity. Challenge yourself, build your portfolio, and get noticed." size="md" />
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative mb-20">
            <div className="glass rounded-3xl p-8 md:p-12 text-center glow-border relative overflow-hidden">
              <div className="absolute inset-0 overflow-hidden">
                <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-envision-cyan/10 to-transparent"
                  animate={{ x: ["-100%", "100%"] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />
              </div>
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-envision-cyan/50 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-envision-cyan/50 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-envision-cyan/50 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-envision-cyan/50 rounded-br-lg" />
              <div className="relative z-10">
                <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="inline-flex mb-6">
                  <Clock size={48} className="text-envision-cyan" />
                </motion.div>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Medal className="text-yellow-400" size={28} />
                  <h2 className="font-display font-bold text-3xl md:text-4xl">
                    <span className="text-white">Coming </span>
                    <span className="bg-clip-text text-transparent animate-shimmer" style={{ backgroundImage: "linear-gradient(90deg, #00d4ff, #fff, #00d4ff)", backgroundSize: "200% auto" }}>Soon</span>
                  </h2>
                  <Medal className="text-yellow-400" size={28} />
                </div>
                <p className="text-envision-muted text-lg max-w-2xl mx-auto mb-2">Our flagship competition series is in development.</p>
                <p className="text-envision-cyan text-sm">Details to be announced</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">What to Expect</h2>
            <p className="text-envision-muted max-w-2xl mx-auto">We&apos;re building something exceptional. Here&apos;s a preview of the competition experience.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {features.map((f, i) => (
              <GlassCard key={f.title} delay={i * 0.1}>
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 p-4 rounded-xl bg-envision-cyan/10 border border-envision-cyan/20"><f.icon className="w-7 h-7 text-envision-cyan" /></div>
                  <div><h3 className="font-display font-semibold text-xl text-white mb-2">{f.title}</h3><p className="text-envision-muted text-sm leading-relaxed">{f.description}</p></div>
                </div>
              </GlassCard>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-3xl p-8 md:p-12 mb-20 glow-border">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-6">Why Compete?</h3>
              <p className="text-envision-light/90 text-base md:text-lg leading-relaxed mb-8">
                Case competitions are more than just contests — they&apos;re accelerated learning experiences. In a matter of days, you&apos;ll tackle real business challenges, develop presentation skills, learn to work under pressure, and create portfolio pieces that demonstrate your capabilities to future employers.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[{ value: "100+", label: "Expected Participants" }, { value: "4", label: "Competition Tracks" }, { value: "$5K+", label: "In Prizes" }, { value: "20+", label: "Industry Mentors" }].map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="font-display font-bold text-3xl md:text-4xl text-gradient mb-1">{s.value}</div>
                <div className="text-envision-muted text-xs md:text-sm">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
            <div className="glass rounded-2xl p-8 md:p-10 max-w-2xl mx-auto glow-border">
              <h3 className="font-display font-semibold text-2xl text-white mb-4">Stay in the Loop</h3>
              <p className="text-envision-muted mb-6">Be the first to know when registration opens. Follow us on Instagram for all competition updates.</p>
              <motion.a href="https://www.instagram.com/envisionutd/" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary inline-flex items-center gap-3">
                <Instagram size={20} /> Follow for Updates <ExternalLink size={16} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
