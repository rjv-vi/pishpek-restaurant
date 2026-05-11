"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { story } from "@/data/content";

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="container-page">
        <SectionHeader
          eyebrow={story.eyebrow}
          script="наша история"
          title={story.title}
        />

        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image — vertical */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative aspect-[4/5] rounded-sm overflow-hidden vignette"
          >
            <motion.div
              style={{ y: imgY, scale: imgScale }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85"
                alt="Атмосфера ресторана"
                fill
                sizes="(max-width:1024px) 100vw, 40vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent pointer-events-none" />

            {/* Floating frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-1 -right-1 sm:-bottom-3 sm:-right-3 bg-coal/90 backdrop-blur-sm border border-gold/30 px-5 py-4 max-w-[16rem]"
            >
              <p className="script text-2xl text-gold-soft leading-none mb-1">Бишкек</p>
              <p className="text-cream-muted text-xs leading-relaxed">
                Когда-то — крепость Пишпек на Великом Шёлковом пути
              </p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="space-y-5">
              {story.body.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.1 }}
                  className="text-cream-soft text-base sm:text-lg leading-relaxed text-pretty"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-white/[0.06]"
            >
              {story.stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                >
                  <p className="font-display text-3xl sm:text-4xl text-gold leading-none">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-cream-dim leading-snug">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
