"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Flame, Sparkles, Leaf } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Ornament } from "@/components/ui/Ornament";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { menu, type MenuItem } from "@/data/menu";
import { cn } from "@/lib/cn";

const tagMeta: Record<
  string,
  { label: string; icon: React.ComponentType<{ className?: string }>; className: string }
> = {
  hit: { label: "Хит", icon: Flame, className: "bg-ember/15 text-ember border-ember/30" },
  chef: { label: "От шефа", icon: Sparkles, className: "bg-gold/10 text-gold border-gold/30" },
  new: { label: "Новинка", icon: Sparkles, className: "bg-cream/10 text-cream border-cream/20" },
  vegan: { label: "Вега", icon: Leaf, className: "bg-emerald-900/30 text-emerald-300 border-emerald-700/40" },
  spicy: { label: "Остро", icon: Flame, className: "bg-blood/20 text-red-300 border-red-900/40" },
};

export function MenuPage() {
  const [active, setActive] = useState<string>(menu[0].id);

  // ScrollSpy для активации категории при скролле
  useEffect(() => {
    const sections = menu.map((c) => document.getElementById(`cat-${c.id}`));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActive(visible.target.id.replace("cat-", ""));
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(`cat-${id}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
      {/* Top hero */}
      <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 lg:pt-48 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 candle-glow pointer-events-none" />

        <div className="container-page relative">
          <SectionHeader
            eyebrow="Меню"
            script="ашмын дасторкон"
            title={"Вкус, передающийся\nсквозь поколения"}
            subtitle="Аутентичные кыргызские блюда в авторской подаче. Сезонные ингредиенты, локальные поставщики, традиционные техники."
          />
        </div>
      </section>

      {/* Sticky category nav */}
      <nav
        aria-label="Категории меню"
        className="sticky top-[64px] sm:top-[72px] z-30 bg-night/85 backdrop-blur-xl border-y border-white/[0.05]"
      >
        <div className="container-page">
          <ul className="flex gap-1 overflow-x-auto py-3 -mx-2 px-2 scrollbar-none">
            {menu.map((cat) => {
              const isActive = active === cat.id;
              return (
                <li key={cat.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollTo(cat.id)}
                    className={cn(
                      "relative px-4 py-2 text-sm whitespace-nowrap transition-colors duration-300 rounded-full",
                      isActive
                        ? "text-night"
                        : "text-cream-muted hover:text-cream",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cat-pill"
                        className="absolute inset-0 bg-gold rounded-full"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative">{cat.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Categories */}
      <div className="container-page py-12 sm:py-16">
        {menu.map((category, ci) => (
          <section
            key={category.id}
            id={`cat-${category.id}`}
            className="scroll-mt-32 pt-12 sm:pt-20 first:pt-0"
          >
            {/* Category header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="text-center mb-10 sm:mb-14"
            >
              <span className="script text-2xl sm:text-3xl">{category.subtitle}</span>
              <h2 className="font-display text-4xl sm:text-5xl text-cream mt-1">
                {category.title}
              </h2>
              <div className="mt-4 flex justify-center">
                <Ornament className="h-4" />
              </div>
              <p className="mt-4 max-w-xl mx-auto text-cream-muted text-sm sm:text-base">
                {category.description}
              </p>
            </motion.div>

            {/* Items grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
              {category.items.map((item, i) => (
                <MenuItemCard key={item.id} item={item} index={i} />
              ))}
            </div>

            {ci !== menu.length - 1 && (
              <div className="mt-16 sm:mt-20 divider opacity-40" />
            )}
          </section>
        ))}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-20 sm:mt-28 text-center"
        >
          <p className="script text-2xl text-gold-soft">конок болуңуз</p>
          <h3 className="font-display text-3xl sm:text-4xl text-cream mt-2 mb-6">
            Приходите. Мы готовим
          </h3>
          <p className="text-cream-muted text-sm max-w-md mx-auto mb-8">
            Меню обновляется по сезонам. Полную карту с винами и крепкими напитками — по запросу у официанта.
          </p>
          <ButtonLink href="/#contact" variant="primary">
            Забронировать столик
          </ButtonLink>
        </motion.div>
      </div>
    </>
  );
}

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative flex gap-4 sm:gap-5 bg-soil/30 border border-white/[0.04] hover:border-gold/30 p-4 sm:p-5 transition-colors duration-500"
    >
      {/* Image */}
      <div className="relative w-28 h-28 sm:w-36 sm:h-36 shrink-0 overflow-hidden rounded-sm">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width:640px) 7rem, 9rem"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-night/40" />
      </div>

      {/* Body */}
      <div className="flex flex-col min-w-0 flex-1">
        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-1.5">
            {item.tags.map((t) => {
              const meta = tagMeta[t];
              if (!meta) return null;
              const Icon = meta.icon;
              return (
                <span
                  key={t}
                  className={cn(
                    "inline-flex items-center gap-1 text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full border",
                    meta.className,
                  )}
                >
                  <Icon className="w-2.5 h-2.5" />
                  {meta.label}
                </span>
              );
            })}
          </div>
        )}

        {item.nameKg && (
          <span className="script text-base text-gold-soft leading-none mb-0.5">
            {item.nameKg}
          </span>
        )}
        <h3 className="font-display text-xl sm:text-2xl text-cream group-hover:text-gold transition-colors leading-tight">
          {item.name}
        </h3>

        <p className="mt-2 text-cream-muted text-xs sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-2">
          {item.description}
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          <span className="text-cream-dim text-[10px] sm:text-xs uppercase tracking-widest">
            {item.weight}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={hovered ? "hover" : "default"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="font-display text-lg sm:text-xl text-gold"
            >
              {item.price} <span className="text-xs">с</span>
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}
