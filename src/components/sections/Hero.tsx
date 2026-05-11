"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { OrnamentCorner } from "@/components/ui/Ornament";
import { restaurant } from "@/data/restaurant";
import { heroImages } from "@/data/content";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Параллакс: фото движется медленнее текста + zoom-out
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  // Контент уходит вверх и тает
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-night"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={heroImages[0]}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Multi-layer overlay — усилен для читаемости текста на любом фоне */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-night/55 via-night/70 to-night"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-night/70 via-night/30 to-night/50" />
      <div className="absolute inset-0 bg-night/25" />
      <div className="absolute inset-0 candle-glow pointer-events-none" />
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Corner ornaments */}
      <OrnamentCorner className="absolute top-24 left-4 sm:left-8 hidden sm:block opacity-60" />
      <OrnamentCorner
        flip
        className="absolute top-24 right-4 sm:right-8 hidden sm:block opacity-60"
      />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 h-full flex flex-col"
      >
        <div className="container-page flex-1 flex flex-col justify-center items-center text-center pt-20 pb-12">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="ornament mb-6"
          >
            <span className="eyebrow !text-gold">с 2012 года · Бишкек</span>
          </motion.div>

          {/* Script accent */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="script text-2xl sm:text-3xl md:text-4xl mb-2"
          >
            Добро пожаловать в
          </motion.span>

          {/* Hero title — by-letter reveal */}
          <h1 className="font-display text-cream leading-[0.9] tracking-tight">
            <span className="sr-only">ПИШПЕК</span>
            <span aria-hidden className="flex justify-center gap-1 sm:gap-2 md:gap-3">
              {Array.from("ПИШПЕК").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 60, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.9 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block text-[clamp(3.2rem,13vw,10rem)] font-medium text-gold-shimmer"
                  style={{ transformPerspective: 800 }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="mt-6 max-w-xl text-cream-soft text-base sm:text-lg md:text-xl leading-relaxed text-pretty"
          >
            {restaurant.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="mt-2 text-cream-dim text-sm italic"
          >
            {restaurant.taglineKg}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.0 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <ButtonLink href="#contact" variant="primary">
              Забронировать столик
            </ButtonLink>
            <ButtonLink href="/menu" variant="ghost">
              Открыть меню
            </ButtonLink>
          </motion.div>
        </div>

        {/* Bottom info bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.2 }}
          className="container-page pb-10 sm:pb-14"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4 text-cream-muted text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <span>{restaurant.address}</span>
            </div>

            <a href="#" aria-label="Прокрутить ниже" className="hidden sm:flex items-center gap-2 group">
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="block w-px h-10 bg-gradient-to-b from-gold/10 via-gold to-gold/10"
              />
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-cream-dim group-hover:text-gold transition-colors">
                Scroll
              </span>
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="w-3 h-3 text-gold" />
              </motion.span>
            </a>

            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-gold" />
              <span>
                {restaurant.hoursLabel} · {restaurant.hours}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
