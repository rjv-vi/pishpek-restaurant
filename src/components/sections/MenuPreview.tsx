"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { featuredItems } from "@/data/menu";

export function MenuPreview() {
  return (
    <section className="relative py-24 sm:py-32 lg:py-40 bg-coal overflow-hidden">
      <div className="absolute inset-0 candle-glow pointer-events-none opacity-60" />

      <div className="container-page relative">
        <SectionHeader
          eyebrow="Меню"
          script="ашмын дасторкон"
          title={"Подача,\nкоторую помнят"}
          subtitle="Три блюда, ради которых стоит приехать. Полное меню — на отдельной странице."
        />

        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
          {featuredItems.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative bg-soil/40 border border-white/[0.04] hover:border-gold/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />

                {/* Tag */}
                {item.tags?.[0] && (
                  <span className="absolute top-4 left-4 px-3 py-1 text-[10px] tracking-[0.2em] uppercase bg-ember text-night font-medium rounded-full">
                    {item.tags[0] === "hit"
                      ? "Хит"
                      : item.tags[0] === "chef"
                      ? "От шефа"
                      : item.tags[0] === "new"
                      ? "Новинка"
                      : item.tags[0]}
                  </span>
                )}

                {/* Price tag — floating */}
                <div className="absolute top-4 right-4 backdrop-blur-md bg-night/60 border border-white/10 px-3 py-1 rounded-full">
                  <span className="text-cream font-display text-sm">
                    {item.price} <span className="text-gold text-xs">с</span>
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-7">
                {item.nameKg && (
                  <p className="script text-xl text-gold-soft mb-1 leading-none">
                    {item.nameKg}
                  </p>
                )}
                <h3 className="font-display text-2xl sm:text-3xl text-cream group-hover:text-gold transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="mt-3 text-cream-muted text-sm leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                <div className="mt-5 pt-5 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-cream-dim text-xs uppercase tracking-widest">
                    {item.weight}
                  </span>
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1 text-xs text-gold hover:gap-2 transition-all duration-300"
                  >
                    Подробнее
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <ButtonLink href="/menu" variant="outline">
            Полное меню
            <ArrowUpRight className="w-4 h-4" />
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
