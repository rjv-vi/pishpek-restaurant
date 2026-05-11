import { cn } from "@/lib/cn";

/** Стилизованный логотип ресторана — силуэт крепостных башен (отсылка к историческому Пишпеку). */
export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 64 64"
        aria-hidden
        className="h-9 w-9 sm:h-10 sm:w-10 shrink-0"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8c89a" />
            <stop offset="55%" stopColor="#d4a574" />
            <stop offset="100%" stopColor="#b8884f" />
          </linearGradient>
        </defs>
        {/* Внешнее кольцо — намёк на солнце Кыргызстана */}
        <circle
          cx="32"
          cy="32"
          r="30"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="1.5"
        />
        {/* Башни-крепость */}
        <g fill="url(#goldGrad)">
          {/* Левая башня */}
          <rect x="12" y="26" width="9" height="20" />
          <polygon points="12,26 16.5,21 21,26" />
          <rect x="14" y="29" width="2" height="3" fill="#0a0807" />
          <rect x="17" y="29" width="2" height="3" fill="#0a0807" />
          {/* Правая башня */}
          <rect x="43" y="26" width="9" height="20" />
          <polygon points="43,26 47.5,21 52,26" />
          <rect x="45" y="29" width="2" height="3" fill="#0a0807" />
          <rect x="48" y="29" width="2" height="3" fill="#0a0807" />
          {/* Центральная башня */}
          <rect x="25" y="20" width="14" height="26" />
          <polygon points="25,20 32,14 39,20" />
          <rect x="28" y="24" width="3" height="4" fill="#0a0807" />
          <rect x="33" y="24" width="3" height="4" fill="#0a0807" />
          <rect x="30" y="32" width="4" height="8" fill="#0a0807" />
          {/* Основание-стена */}
          <rect x="10" y="44" width="44" height="4" />
        </g>
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-xl sm:text-2xl tracking-[0.18em] text-cream">
            ПИШПЕК
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] text-gold uppercase mt-0.5">
            ресторан
          </span>
        </div>
      )}
    </div>
  );
}
