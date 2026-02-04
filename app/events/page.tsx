"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, Calendar, ExternalLink } from "lucide-react";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";

const eventTypes = [
  {
    title: "Data Visualization Workshops",
    image: "/events/event-1.jpg",
    description:
      "Hands-on workshops covering industry-standard tools such as Tableau, Power BI, and more. Learn to transform raw data into compelling visual stories that drive decisions.",
  },
  {
    title: "Data Hackathons",
    image: "/events/event-2.jpg",
    description:
      "Compete in data hackathons where we occasionally partner with companies, giving participants real-world business problems to work on with real datasets and stakeholder feedback.",
  },
  {
    title: "Networking & Corporate Speaker Events",
    image: "/events/event-3.jpg",
    description:
      "Connect with industry professionals and hear from corporate speakers who share their career journeys, insights, and advice on breaking into the data and analytics space.",
  },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Events"
        subtitle="Stay updated on workshops, hackathons, networking sessions, and more"
        size="md"
      />

      {/* Main CTA Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Instagram CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="glass rounded-3xl p-8 md:p-12 max-w-3xl mx-auto glow-border relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-envision-cyan/20 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-envision-teal/20 to-transparent rounded-full blur-3xl" />
              </div>

              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="inline-flex p-5 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 mb-6"
                >
                  <Instagram size={40} className="text-white" />
                </motion.div>

                <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
                  Follow Us for Latest Events
                </h2>
                <p className="text-envision-muted text-base md:text-lg mb-8 max-w-lg mx-auto">
                  All our events are announced first on Instagram. Follow us to
                  never miss a workshop, hackathon, or networking opportunity.
                </p>

                <motion.a
                  href="https://www.instagram.com/envisionutd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary inline-flex items-center gap-3 text-base"
                >
                  <Instagram size={20} />
                  View Events on Instagram
                  <ExternalLink size={16} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Event Types */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h3 className="font-display font-semibold text-2xl text-white text-center mb-2">
              What We Do
            </h3>
            <p className="text-envision-muted text-center mb-12">
              Three pillars of programming that define the Envision experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventTypes.map((event, index) => (
              <GlassCard key={event.title} delay={index * 0.1} className="p-0 overflow-hidden">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-envision-dark via-envision-dark/50 to-transparent" />
                </div>
                <div className="p-6">
                  <h4 className="font-display font-semibold text-lg text-white mb-3">
                    {event.title}
                  </h4>
                  <p className="text-envision-muted text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20"
          >
            <h3 className="font-display font-semibold text-2xl text-white text-center mb-12">
              More of What to Expect
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Tableau Training",
                "Power BI Labs",
                "Industry Panels",
                "Company Partnerships",
                "Guest Speakers",
                "Career Prep",
                "Social Events",
                "Hackathons",
              ].map((type, index) => (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass rounded-xl p-4 text-center text-sm text-envision-light hover:text-envision-cyan hover:border-envision-cyan/30 transition-all cursor-default"
                >
                  {type}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
