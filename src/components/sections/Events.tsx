"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { events } from "@/data/content";

export function Events() {
  return (
    <section
      id="events"
      className="relative py-24 sm:py-32 lg:py-40 bg-coal overflow-hidden"
    >
      <div className="absolute inset-0 candle-glow pointer-events-none opacity-50" />

      <div className="container-page relative">
        <SectionHeader
          eyebrow="События"
          script="мерекелер"
          title={"Праздники,\nкоторые запомнят"}
          subtitle="От делового ужина до большого тоя — мы продумаем формат, меню и атмосферу под ваше событие."
        />

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {events.map((event, i) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden"
            >
              {/* Background image */}
              <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" />
                <div className="absolute inset-0 grain pointer-events-none" />
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                <span className="eyebrow !text-gold-soft mb-2">{event.subtitle}</span>
                <h3 className="font-display text-3xl sm:text-4xl text-cream mb-3">
                  {event.title}
                </h3>
                <p className="text-cream-muted text-sm leading-relaxed mb-5 max-w-xs">
                  {event.description}
                </p>

                {/* Perks — appear on hover or always on mobile */}
                <ul className="space-y-2 mb-5">
                  {event.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-2 text-xs text-cream/80"
                    >
                      <Check className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <ButtonLink
                    href="#contact"
                    variant="outline"
                    className="!text-xs !px-5 !py-2"
                  >
                    Обсудить событие
                  </ButtonLink>
                </div>
              </div>

              {/* Edge accent */}
              <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-gold via-transparent to-gold opacity-0 group-hover:opacity-60 transition-opacity duration-700" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
