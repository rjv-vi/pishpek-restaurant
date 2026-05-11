import { cn } from "@/lib/cn";

/**
 * Декоративный кыргызский орнамент — стилизованный мотив "ою-кеште".
 * Используется как разделитель секций.
 */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 24"
      aria-hidden
      className={cn("h-5 w-auto text-gold", className)}
    >
      <defs>
        <linearGradient id="ornFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#ornFade)" strokeWidth="1" strokeLinecap="round">
        {/* Левая боковая линия */}
        <line x1="0" y1="12" x2="36" y2="12" />
        {/* Левый завиток */}
        <path d="M36 12 C 40 6, 46 6, 50 12 C 52 16, 56 16, 58 12" />
        {/* Центральный ромб */}
        <path d="M60 4 L 68 12 L 60 20 L 52 12 Z" />
        {/* Правый завиток */}
        <path d="M62 12 C 64 16, 68 16, 70 12 C 74 6, 80 6, 84 12" />
        {/* Правая боковая линия */}
        <line x1="84" y1="12" x2="120" y2="12" />
      </g>
      <circle cx="60" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

/** Угловой орнамент — лёгкий акцент в углу секции */
export function OrnamentCorner({
  className,
  flip,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      aria-hidden
      className={cn("h-12 w-12 text-gold-deep", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6">
        <path d="M2 2 L 30 2 L 30 6 L 6 6 L 6 30 L 2 30 Z" fill="currentColor" />
        <path d="M14 14 C 20 8, 30 8, 34 18 C 36 24, 32 30, 26 30" />
        <circle cx="14" cy="14" r="1.5" fill="currentColor" />
      </g>
    </svg>
  );
}
