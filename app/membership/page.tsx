"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Sparkles, Users, Trophy, Briefcase, GraduationCap, ExternalLink } from "lucide-react";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";

const benefits = [
  { icon: GraduationCap, title: "Hands-On Learning", description: "Access to exclusive workshops, bootcamps, and skill-building sessions on Tableau, Power BI, and more." },
  { icon: Users, title: "Powerful Network", description: "Connect with like-minded students, alumni, and industry mentors who can open doors to internships and full-time roles." },
  { icon: Trophy, title: "Competition Ready", description: "Priority access to data hackathons with dedicated prep sessions, team formation support, and mentor guidance." },
  { icon: Briefcase, title: "Career Advancement", description: "Resume reviews, mock interviews, and direct connections to recruiting opportunities from our partner companies." },
];

const faqs = [
  { question: "Who can join Envision?", answer: "Envision is open to all UT Dallas students regardless of major or year. Whether you're in business, engineering, sciences, or arts, if you're interested in data visualization and analytics, you belong here." },
  { question: "What does the $10 membership fee cover?", answer: "Your annual membership fee covers access to all regular events, workshop materials, competition registration support, networking sessions, and our private member community. Some special events may have separate fees." },
  { question: "What's the time commitment?", answer: "We host 2-4 events per month. As a member, you choose which events to attend based on your interests and schedule. There's no minimum attendance requirement, but active members get the most value." },
  { question: "Can I join mid-semester?", answer: "Absolutely! While we encourage joining at the start of the semester for the full experience, you can apply any time. Your membership remains active for the academic year." },
  { question: "How do I become a board member or director?", answer: "Leadership positions are filled each spring through an application process open to active members. Stay engaged, demonstrate initiative, and watch for application announcements." },
];

export default function MembershipPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <PageHero title="Membership" subtitle="Join a community that accelerates your growth and expands your horizons" size="md" />
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 mb-16 glow-border relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-envision-cyan/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-1/2">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="text-envision-cyan" size={24} />
                    <span className="text-envision-cyan font-semibold text-sm uppercase tracking-wider">Member Benefits</span>
                  </div>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6">Everything You Get as an Envision Member</h2>
                  <p className="text-envision-muted text-base mb-8 leading-relaxed">Our membership provides maximum value for students serious about data visualization, analytics, and building their careers in tech and business.</p>
                  <div className="glass rounded-2xl p-6 inline-block">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display font-bold text-5xl text-gradient">$10</span>
                      <span className="text-envision-muted text-lg">/year</span>
                    </div>
                    <p className="text-envision-muted text-sm mt-2">Full academic year access</p>
                  </div>
                </div>
                <div className="lg:w-1/2 space-y-4">
                  {["All workshops and technical sessions", "Industry networking events", "Data hackathon prep and support", "Career development resources", "Private member community access", "Resume and interview prep", "Priority event registration", "Leadership opportunities"].map((b, i) => (
                    <motion.div key={b} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-envision-cyan/20 flex items-center justify-center"><Check size={14} className="text-envision-cyan" /></div>
                      <span className="text-envision-light">{b}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-10 pt-10 border-t border-white/10">
                <motion.a href="https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform"
                  target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary inline-flex items-center gap-3 text-base">
                  Apply to Join <ExternalLink size={18} />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {benefits.map((b, i) => (
              <GlassCard key={b.title} delay={i * 0.1}>
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 p-4 rounded-xl bg-envision-cyan/10 border border-envision-cyan/20"><b.icon className="w-7 h-7 text-envision-cyan" /></div>
                  <div><h3 className="font-display font-semibold text-xl text-white mb-2">{b.title}</h3><p className="text-envision-muted text-sm leading-relaxed">{b.description}</p></div>
                </div>
              </GlassCard>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display font-bold text-3xl text-white text-center mb-4">Frequently Asked Questions</h2>
            <p className="text-envision-muted text-center mb-12">Everything you need to know about joining Envision</p>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass rounded-xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                    <span className="font-semibold text-white pr-4">{faq.question}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
                      <ChevronDown size={20} className="text-envision-cyan" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <p className="px-5 pb-5 text-envision-muted text-sm leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
