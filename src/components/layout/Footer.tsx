import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Ornament } from "@/components/ui/Ornament";
import { navLinks, restaurant } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="relative bg-coal border-t border-white/[0.05] overflow-hidden">
      <div className="absolute inset-0 candle-glow pointer-events-none opacity-50" />
      <div className="container-page relative py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 text-cream-muted text-sm leading-relaxed max-w-sm">
              Ресторан, где кочевые традиции встречают высокую кухню. Каждый ужин — маленькое путешествие по
              долинам и горам Кыргызстана.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={restaurant.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid place-items-center w-10 h-10 rounded-full border border-white/10 hover:border-gold hover:text-gold transition-all text-cream-muted"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={restaurant.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid place-items-center w-10 h-10 rounded-full border border-white/10 hover:border-gold hover:text-gold transition-all text-cream-muted hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <h3 className="eyebrow mb-5">Навигация</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4">
            <h3 className="eyebrow mb-5">Контакты</h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span>
                  {restaurant.address}
                  <br />
                  <span className="text-cream-dim text-xs">
                    {restaurant.city}, {restaurant.postalCode}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`tel:${restaurant.phoneClean}`}
                  className="hover:text-gold transition-colors"
                >
                  {restaurant.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>
                  {restaurant.hoursLabel} · {restaurant.hours}
                </span>
              </li>
              <li className="text-xs text-cream-dim pt-2">
                Age control · {restaurant.ageControl}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <Ornament className="h-4 opacity-50" />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-dim">
          <p>© {new Date().getFullYear()} Ресторан «ПИШПЕК». Все права защищены.</p>
          <p className="font-mono tracking-wider">PISHPEK — BISHKEK · KG</p>
        </div>
      </div>
    </footer>
  );
}
