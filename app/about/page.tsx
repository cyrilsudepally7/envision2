"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Lightbulb, Users, TrendingUp, Rocket } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import CountUp from "@/components/CountUp";

const slides = [
  "/about/slide-1.jpg",
  "/about/slide-2.jpg",
  "/about/slide-3.jpg",
  "/about/slide-4.jpg",
  "/about/slide-5.jpg",
];

const pillars = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We push boundaries and challenge conventional thinking. Through workshops, hackathons, and collaborative projects, we cultivate a mindset that turns impossible ideas into breakthrough solutions.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We believe growth happens together. Our tight-knit network of data enthusiasts, product thinkers, and tech leaders supports each other through mentorship, knowledge sharing, and lifelong connections.",
  },
  {
    icon: TrendingUp,
    title: "Technical Growth",
    description:
      "From data visualization fundamentals to advanced analytics, we provide hands-on learning experiences that bridge the gap between classroom theory and real-world application.",
  },
  {
    icon: Rocket,
    title: "Impact",
    description:
      "Every project we undertake aims to create measurable value. We partner with industry leaders and tackle challenges that matter, building portfolios that open doors to top-tier opportunities.",
  },
];

const stats = [
  { end: 250, suffix: "+", label: "Active Members" },
  { end: 20, suffix: "+", label: "Events Per Year" },
  { end: 15, suffix: "+", label: "Industry Partners" },
];

export default function AboutPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Hero Slideshow Section */}
      <section className="relative h-screen overflow-hidden flex flex-col">
        {/* Slideshow Background — swipe left */}
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.45, 0, 0.15, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slides[currentSlide]}
              alt={`Envision at UTD - Slide ${currentSlide + 1}`}
              fill
              className="object-cover"
              priority={currentSlide === 0}
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-envision-dark/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-envision-dark via-transparent to-envision-dark/30" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center"
          >
            <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-4">
              <span className="text-gradient">About Us</span>
            </h1>
            <p className="text-envision-muted text-lg md:text-xl max-w-xl mx-auto px-6">
              Shaping the future of data visualization, one innovator at a time
            </p>
          </motion.div>
        </div>

        {/* KPI Stats at Bottom Center of Hero */}
        <div className="relative z-20 pb-24">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass rounded-2xl p-6 md:p-8 glow-border"
            >
              <div className="grid grid-cols-3 gap-6 md:gap-12">
                {stats.map((stat, index) => (
                  <CountUp
                    key={stat.label}
                    end={stat.end}
                    suffix={stat.suffix}
                    label={stat.label}
                    duration={2.5}
                    delay={0.8 + index * 0.2}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-envision-cyan"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-envision-dark to-transparent z-10" />
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-24"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-8">
              Our Mission
            </h2>
            <p className="text-envision-light/90 text-lg md:text-xl leading-relaxed mb-6">
              Envision aims to build a community for data visualization
              enthusiasts to share resources, ideas, and to improve how data
              visualization is being used around the world.
            </p>
            <p className="text-envision-muted text-base md:text-lg leading-relaxed">
              Through immersive workshops, industry partnerships, competitive
              challenges, and a supportive peer network, we equip members with
              the technical skills, strategic thinking, and professional
              connections needed to thrive in the modern tech landscape.
              Whether you&apos;re just starting your journey or preparing to
              launch your career, Envision provides the platform to turn your
              vision into reality.
            </p>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-envision-cyan/30 to-transparent mb-24"
          />

          {/* Pillars Section */}
          <SectionHeader
            title="Our Pillars"
            subtitle="The foundational values that drive everything we do"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {pillars.map((pillar, index) => (
              <GlassCard key={pillar.title} delay={index * 0.1}>
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 p-4 rounded-xl bg-envision-cyan/10 border border-envision-cyan/20">
                    <pillar.icon className="w-7 h-7 text-envision-cyan" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-xl text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-envision-muted text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
