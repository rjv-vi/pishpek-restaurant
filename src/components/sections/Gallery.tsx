"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { galleryImages } from "@/data/content";

export function Gallery() {
  return (
    <section
      id="atmosphere"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="container-page">
        <SectionHeader
          eyebrow="Атмосфера"
          script="достук жайы"
          title={"Тёплый свет,\nнеспешный вечер"}
          subtitle="Каждая деталь нашего интерьера и сервиса работает на одно — чтобы вы хотели остаться чуть дольше."
        />
      </div>

      {/* Masonry-like layout — нестандартная сетка */}
      <div className="mt-16 lg:mt-24 container-page">
        <div className="grid grid-cols-12 grid-rows-[repeat(8,minmax(50px,1fr))] gap-3 sm:gap-4 h-[140vw] sm:h-[80vw] lg:h-[700px] max-h-[900px]">
          {[
            { src: galleryImages[0].src, alt: galleryImages[0].alt, cls: "col-span-7 row-span-5 sm:col-span-6 sm:row-span-5 lg:col-span-5 lg:row-span-5" },
            { src: galleryImages[1].src, alt: galleryImages[1].alt, cls: "col-span-5 row-span-3 sm:col-span-3 sm:row-span-3 lg:col-span-3 lg:row-span-4" },
            { src: galleryImages[2].src, alt: galleryImages[2].alt, cls: "col-span-5 row-span-3 sm:col-span-3 sm:row-span-2 lg:col-span-4 lg:row-span-4" },
            { src: galleryImages[3].src, alt: galleryImages[3].alt, cls: "col-span-7 row-span-3 sm:col-span-6 sm:row-span-3 lg:col-span-5 lg:row-span-3" },
            { src: galleryImages[4].src, alt: galleryImages[4].alt, cls: "col-span-5 row-span-2 sm:col-span-3 sm:row-span-2 lg:col-span-3 lg:row-span-4" },
            { src: galleryImages[5].src, alt: galleryImages[5].alt, cls: "col-span-12 row-span-2 sm:col-span-3 sm:row-span-3 lg:col-span-4 lg:row-span-3" },
          ].map((tile, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative overflow-hidden group ${tile.cls}`}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="absolute inset-0 border border-white/0 group-hover:border-gold/30 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
