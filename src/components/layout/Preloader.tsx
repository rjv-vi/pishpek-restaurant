"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Минимум 900мс для эффекта, плюс ждём загрузки фонтов
    const minDelay = new Promise((r) => setTimeout(r, 900));
    Promise.all([minDelay, document.fonts.ready]).then(() => setDone(true));
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-night flex items-center justify-center"
          aria-hidden
        >
          <div className="absolute inset-0 candle-glow opacity-60" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <motion.svg
              viewBox="0 0 64 64"
              className="h-16 w-16 sm:h-20 sm:w-20 text-gold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <defs>
                <linearGradient id="preG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e8c89a" />
                  <stop offset="100%" stopColor="#b8884f" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="32"
                cy="32"
                r="30"
                fill="none"
                stroke="url(#preG)"
                strokeWidth="1.5"
                strokeDasharray="190"
                initial={{ strokeDashoffset: 190 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              />
              <g fill="url(#preG)">
                <rect x="12" y="26" width="9" height="20" />
                <polygon points="12,26 16.5,21 21,26" />
                <rect x="43" y="26" width="9" height="20" />
                <polygon points="43,26 47.5,21 52,26" />
                <rect x="25" y="20" width="14" height="26" />
                <polygon points="25,20 32,14 39,20" />
                <rect x="10" y="44" width="44" height="4" />
              </g>
            </motion.svg>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-center gap-1"
            >
              <span className="font-display text-2xl tracking-[0.32em] text-cream">
                ПИШПЕК
              </span>
              <span className="text-[10px] tracking-[0.4em] uppercase text-gold">
                ресторан
              </span>
            </motion.div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
              className="h-px w-32 bg-gradient-to-r from-transparent via-gold to-transparent origin-left"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
