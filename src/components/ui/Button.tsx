"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline";

type ButtonOwnProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-ember to-ember-soft text-night hover:shadow-[0_8px_30px_rgba(224,122,45,0.4)]",
  ghost:
    "bg-white/[0.04] text-cream backdrop-blur-sm border border-white/10 hover:border-gold/60 hover:bg-white/[0.07]",
  outline:
    "border border-gold/50 text-gold hover:border-gold hover:text-gold-soft hover:bg-gold/[0.05]",
};

const base =
  "relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ease-out overflow-hidden group cursor-pointer select-none";

type ButtonProps = ButtonOwnProps &
  Omit<HTMLMotionProps<"button">, keyof ButtonOwnProps>;

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(base, variantClasses[variant], className)}
      {...props}
    >
      <ButtonContent variant={variant}>{children}</ButtonContent>
    </motion.button>
  );
}

type ButtonLinkProps = ButtonOwnProps & {
  href: string;
  external?: boolean;
};

export function ButtonLink({
  variant = "primary",
  className,
  href,
  external,
  children,
}: ButtonLinkProps) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, variantClasses[variant], className)}
      >
        <ButtonContent variant={variant}>{children}</ButtonContent>
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, variantClasses[variant], className)}>
      <ButtonContent variant={variant}>{children}</ButtonContent>
    </Link>
  );
}

function ButtonContent({
  variant,
  children,
}: {
  variant: Variant;
  children: React.ReactNode;
}) {
  return (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
        />
      )}
    </>
  );
}
