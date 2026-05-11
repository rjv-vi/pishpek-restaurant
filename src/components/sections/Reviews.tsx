"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { reviews } from "@/data/content";

export function Reviews() {
  return (
    <section className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="container-page">
        <SectionHeader
          eyebrow="Отзывы"
          script="конок сөзү"
          title={"Голос наших гостей"}
        />

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {reviews.map((review, i) => (
            <motion.figure
              key={review.author}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative bg-gradient-to-b from-soil/40 to-soil/10 border border-white/[0.04] p-7 lg:p-9 group hover:border-gold/30 transition-colors duration-500"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/15" />

              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-3.5 h-3.5 ${
                      idx < review.rating ? "text-gold fill-gold" : "text-cream-dim"
                    }`}
                  />
                ))}
              </div>

              <blockquote className="text-cream-soft text-base leading-relaxed text-pretty">
                «{review.text}»
              </blockquote>

              <figcaption className="mt-6 pt-5 border-t border-white/[0.06]">
                <p className="text-cream font-medium text-sm">{review.author}</p>
                <p className="text-cream-dim text-xs mt-0.5">{review.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
