import { MapPin, Mail, MessageCircle, Instagram, Facebook } from "lucide-react";

const address = "80 Carrer d'Andrade, Sant Martí, Barcelona 08020";
const email = "hola@hostalbabylon.com";
const whatsapp = "+34 932 000 000";

export default function Footer({ variant = "default" }) {
  const isDark = variant === "dark";
  return (
    <footer
      className={`mt-auto border-t ${
        isDark ? "border-white/10 bg-ink text-cream" : "border-cream bg-white text-ink"
      }`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-serif text-lg font-semibold">Hostal Babylon</p>
          <p className={`mt-2 text-sm ${isDark ? "text-cream/70" : "text-ink/60"}`}>
            Tu hogar, donde sea.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className={`mt-0.5 shrink-0 ${isDark ? "text-terracotta" : "text-terracotta"}`} size={20} />
          <p className={`text-sm leading-relaxed ${isDark ? "text-cream/80" : "text-ink/70"}`}>{address}</p>
        </div>
        <div className="space-y-3 text-sm">
          <a
            href={`mailto:${email}`}
            className={`flex items-center gap-2 transition-colors ${
              isDark ? "text-cream/80 hover:text-white" : "text-ink/70 hover:text-terracotta"
            }`}
          >
            <Mail size={18} />
            {email}
          </a>
          <a
            href={`https://wa.me/349320000000`}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-2 transition-colors ${
              isDark ? "text-cream/80 hover:text-white" : "text-ink/70 hover:text-terracotta"
            }`}
          >
            <MessageCircle size={18} />
            WhatsApp {whatsapp}
          </a>
        </div>
        <div>
          <p className={`text-xs font-medium uppercase tracking-wider ${isDark ? "text-cream/50" : "text-ink/45"}`}>
            Síguenos
          </p>
          <div className="mt-3 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                isDark
                  ? "bg-white/10 text-cream hover:bg-terracotta hover:text-white"
                  : "bg-cream text-ink hover:bg-terracotta hover:text-white"
              }`}
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                isDark
                  ? "bg-white/10 text-cream hover:bg-terracotta hover:text-white"
                  : "bg-cream text-ink hover:bg-terracotta hover:text-white"
              }`}
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
      <div
        className={`border-t px-4 py-6 text-center text-xs sm:px-6 lg:px-8 ${
          isDark ? "border-white/10 text-cream/45" : "border-cream text-ink/40"
        }`}
      >
        © {new Date().getFullYear()} Hostal Babylon. Experiencia ficticia para demostración.
      </div>
    </footer>
  );
}

export function FooterCompact({ extras = [] }) {
  return (
    <footer className="border-t border-cream bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-8 text-sm text-ink/65 sm:px-6 lg:px-8">
        {extras.map((item) => (
          <span key={item} className="flex items-center gap-1.5">
            {item}
          </span>
        ))}
        <span className="hidden h-4 w-px bg-ink/15 sm:block" aria-hidden />
        <span className="flex items-center gap-1.5">
          <MapPin size={16} className="text-terracotta" />
          80 Carrer d&apos;Andrade, Sant Martí, Barcelona
        </span>
        <a href="https://wa.me/349320000000" className="hover:text-terracotta">
          WhatsApp
        </a>
        <a href="mailto:hola@hostalbabylon.com" className="hover:text-terracotta">
          hola@hostalbabylon.com
        </a>
        <span className="flex gap-2">
          <a href="https://instagram.com" className="hover:text-terracotta" aria-label="Instagram">
            Instagram
          </a>
          <span className="text-ink/30">·</span>
          <a href="https://facebook.com" className="hover:text-terracotta" aria-label="Facebook">
            Facebook
          </a>
        </span>
      </div>
    </footer>
  );
}
