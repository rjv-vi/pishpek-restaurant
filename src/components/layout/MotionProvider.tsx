"use client";

import { MotionConfig } from "motion/react";

/**
 * Глобальная конфигурация Framer Motion.
 * `reducedMotion="user"` — уважает системную настройку пользователя
 * `prefers-reduced-motion: reduce`. В этом случае анимации заменяются
 * мгновенным переходом к финальному состоянию (важно для accessibility
 * и для serverless-снимков страницы).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
