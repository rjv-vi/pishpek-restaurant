"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Демо: имитация отправки
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 lg:py-40 bg-coal overflow-hidden"
    >
      <div className="absolute inset-0 candle-glow pointer-events-none opacity-50" />

      <div className="container-page relative">
        <SectionHeader
          eyebrow="Бронирование"
          script="конок күтөбүз"
          title={"Зарезервируйте\nсвой вечер"}
          subtitle="Оставьте заявку — менеджер свяжется в течение 10 минут и подберёт удобное время."
        />

        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-soil/40 backdrop-blur-sm border border-white/[0.06] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Имя" required>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Айгерим"
                  className="form-input"
                />
              </Field>
              <Field label="Телефон" required>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+996 ___ __ __ __"
                  className="form-input"
                />
              </Field>
              <Field label="Дата" required>
                <input type="date" name="date" required className="form-input" />
              </Field>
              <Field label="Время" required>
                <input type="time" name="time" required className="form-input" />
              </Field>
              <Field label="Гостей" required>
                <select name="guests" required className="form-input">
                  {[2, 3, 4, 5, 6, 8, 10, 12, "15+"].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Повод">
                <select name="occasion" className="form-input">
                  <option>Просто ужин</option>
                  <option>День рождения</option>
                  <option>Деловой ужин</option>
                  <option>Свидание</option>
                  <option>Семейное торжество</option>
                </select>
              </Field>
            </div>

            <Field label="Пожелания" className="mt-5">
              <textarea
                name="notes"
                rows={3}
                placeholder="Тихий стол, у окна, без острого — что важно учесть"
                className="form-input resize-none"
              />
            </Field>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-cream-dim text-xs leading-relaxed max-w-sm">
                Отправляя форму, вы соглашаетесь с обработкой персональных данных. Возрастное ограничение в зале — {restaurant.ageControl}.
              </p>
              <Button type="submit" variant="primary" disabled={submitted}>
                {submitted ? "Заявка отправлена ✓" : "Отправить заявку"}
                {!submitted && <ArrowRight className="w-4 h-4" />}
              </Button>
            </div>
          </motion.form>

          {/* Info card */}
          <motion.aside
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="bg-soil/40 backdrop-blur-sm border border-white/[0.06] p-6 sm:p-8 space-y-5">
              <InfoRow icon={MapPin} label="Адрес">
                {restaurant.address}
                <br />
                <span className="text-cream-dim text-xs">
                  {restaurant.city}, {restaurant.postalCode}
                </span>
              </InfoRow>
              <InfoRow icon={Phone} label="Телефон">
                <a
                  href={`tel:${restaurant.phoneClean}`}
                  className="hover:text-gold transition-colors"
                >
                  {restaurant.phone}
                </a>
              </InfoRow>
              <InfoRow icon={Clock} label="Режим работы">
                {restaurant.hoursLabel}
                <br />
                <span className="text-gold">{restaurant.hours}</span>
              </InfoRow>
              <InfoRow icon={InstagramIcon} label="Социальные сети">
                <a
                  href={restaurant.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  {restaurant.instagramHandle}
                </a>
                <br />
                <span className="text-cream-dim text-xs">
                  {restaurant.followers} подписчиков
                </span>
              </InfoRow>
            </div>

            {/* Map */}
            <div className="relative aspect-[4/3] sm:aspect-video lg:aspect-[4/3] bg-soil border border-white/[0.06] overflow-hidden">
              <iframe
                title="Карта"
                src={restaurant.mapEmbed}
                className="absolute inset-0 w-full h-full grayscale-[0.4] contrast-110"
                loading="lazy"
                style={{ filter: "invert(0.92) hue-rotate(180deg)" }}
              />
              <div className="absolute inset-0 pointer-events-none border border-gold/20" />
            </div>
          </motion.aside>
        </div>
      </div>

      <style jsx>{`
        :global(.form-input) {
          width: 100%;
          background: rgba(10, 8, 7, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.06);
          color: var(--color-cream);
          padding: 0.75rem 1rem;
          font-size: 0.9rem;
          font-family: inherit;
          transition: border-color 0.3s ease, background 0.3s ease;
          border-radius: 0;
        }
        :global(.form-input:focus) {
          outline: none;
          border-color: rgba(212, 165, 116, 0.5);
          background: rgba(10, 8, 7, 0.8);
        }
        :global(.form-input::placeholder) {
          color: rgba(245, 237, 226, 0.35);
        }
        :global(select.form-input) {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23d4a574' d='M3 4.5L6 7.5L9 4.5z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          padding-right: 2.5rem;
        }
        :global(input[type="date"].form-input),
        :global(input[type="time"].form-input) {
          color-scheme: dark;
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  children,
  required,
  className,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-xs uppercase tracking-[0.2em] text-cream-dim font-medium mb-2 inline-block">
        {label}
        {required && <span className="text-ember ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="grid place-items-center w-9 h-9 rounded-full bg-gold/10 border border-gold/20 shrink-0">
        <Icon className="w-4 h-4 text-gold" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-cream-dim mb-1">
          {label}
        </p>
        <div className="text-cream text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
