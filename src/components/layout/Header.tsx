"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navLinks } from "@/data/restaurant";
import { restaurant } from "@/data/restaurant";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  // Блокируем скролл когда меню открыто
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-night/85 backdrop-blur-xl border-b border-white/[0.06] py-3"
            : "py-5",
        )}
      >
        <div className="container-page flex items-center justify-between gap-4">
          <Link href="/" aria-label="ПИШПЕК — главная" className="z-10">
            <Logo />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-cream/80 hover:text-gold transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${restaurant.phoneClean}`}
              className="hidden md:inline-flex items-center gap-2 text-sm text-cream-muted hover:text-gold transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">{restaurant.phone}</span>
            </a>
            <ButtonLink
              href="#contact"
              variant="primary"
              className="hidden sm:inline-flex !px-5 !py-2.5 !text-xs"
            >
              Забронировать
            </ButtonLink>

            {/* Burger */}
            <button
              type="button"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden relative w-11 h-11 grid place-items-center rounded-full border border-white/10 bg-white/[0.04] backdrop-blur z-10"
            >
              <span className="sr-only">Меню</span>
              <span className="relative w-5 h-3.5">
                <motion.span
                  className="absolute left-0 right-0 h-px bg-cream block"
                  animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="absolute left-0 right-0 top-1.5 h-px bg-cream block"
                  animate={open ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="absolute left-0 right-0 h-px bg-cream block"
                  animate={open ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <motion.div
              initial={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
              animate={{ clipPath: "circle(160% at calc(100% - 36px) 36px)" }}
              exit={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 bg-coal candle-glow"
            />
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="relative h-full flex flex-col px-6 pt-28 pb-10 overflow-y-auto"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.35 + i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline justify-between gap-4 py-4 border-b border-white/5"
                    >
                      <span className="font-display text-4xl text-cream group-hover:text-gold transition-colors">
                        {link.label}
                      </span>
                      <span className="text-cream-dim text-xs tracking-widest font-mono">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.85 }}
                className="mt-auto pt-8 space-y-3"
              >
                <a
                  href={`tel:${restaurant.phoneClean}`}
                  className="flex items-center gap-3 text-cream-muted"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  <span>{restaurant.phone}</span>
                </a>
                <p className="text-sm text-cream-dim">{restaurant.address}</p>
                <p className="text-xs text-cream-dim">
                  {restaurant.hoursLabel} · {restaurant.hours}
                </p>
                <ButtonLink href="#contact" variant="primary" className="w-full mt-4">
                  Забронировать столик
                </ButtonLink>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
