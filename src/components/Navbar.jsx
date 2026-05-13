import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

function LogoMark({ textClass }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-terracotta text-white shadow-soft">
        <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden>
          <path
            d="M8 22V12l8-5 8 5v10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 22v-6h4v6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`font-serif text-xl font-semibold tracking-wide ${textClass}`}>Hostal Babylon</span>
    </div>
  );
}

export function Logo({ className = "", variant = "dark" }) {
  const textClass = variant === "light" ? "text-white" : "text-ink";
  return (
    <div className={className}>
      <LogoMark textClass={textClass} />
    </div>
  );
}

export default function Navbar({
  transparent = false,
  bookingCode,
  issueDate,
}) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  const navClass = transparent
    ? "border-transparent bg-transparent text-white"
    : "border-cream/80 bg-white/90 text-ink shadow-soft backdrop-blur-md";

  const linkClass = transparent
    ? "text-white/90 hover:text-white"
    : "text-ink/70 hover:text-terracotta";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${navClass}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 transition-opacity hover:opacity-90">
          <Logo variant={transparent ? "light" : "dark"} />
        </Link>

        {bookingCode && (
          <div className="hidden text-right text-sm sm:block">
            <p className={transparent ? "text-white/70" : "text-ink/50"}>
              Código de reserva
            </p>
            <p
              className={`font-mono font-semibold tracking-tight ${
                transparent ? "text-white" : "text-ink"
              }`}
            >
              {bookingCode}
            </p>
            {issueDate && (
              <p className={`mt-0.5 text-xs ${transparent ? "text-white/60" : "text-ink/45"}`}>
                Fecha de emisión: {issueDate}
              </p>
            )}
          </div>
        )}

        <nav className="hidden items-center gap-8 md:flex">
          {isLanding && (
            <>
              <a href="#sobre" className={`text-sm font-medium ${linkClass}`}>
                Nosotros
              </a>
              <a href="#habitaciones" className={`text-sm font-medium ${linkClass}`}>
                Habitaciones
              </a>
              <a href="#servicios" className={`text-sm font-medium ${linkClass}`}>
                Servicios
              </a>
            </>
          )}
          <Link
            to="/#confirmar-reserva"
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              transparent
                ? "bg-white text-terracotta shadow-soft hover:bg-cream"
                : "bg-terracotta text-white shadow-soft hover:bg-terracotta/90"
            }`}
          >
            Ver reserva
          </Link>
        </nav>

        <button
          type="button"
          className={`rounded-xl p-2 md:hidden ${transparent ? "text-white" : "text-ink"}`}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div
          className={`border-t px-4 py-4 md:hidden ${
            transparent ? "border-white/10 bg-black/40 backdrop-blur-lg" : "border-cream bg-white"
          }`}
        >
          <div className="flex flex-col gap-3">
            {isLanding && (
              <>
                <a href="#sobre" className={`py-2 text-sm font-medium ${linkClass}`} onClick={() => setOpen(false)}>
                  Nosotros
                </a>
                <a
                  href="#habitaciones"
                  className={`py-2 text-sm font-medium ${linkClass}`}
                  onClick={() => setOpen(false)}
                >
                  Habitaciones
                </a>
                <a
                  href="#servicios"
                  className={`py-2 text-sm font-medium ${linkClass}`}
                  onClick={() => setOpen(false)}
                >
                  Servicios
                </a>
              </>
            )}
            <Link
              to="/#confirmar-reserva"
              className="rounded-full bg-terracotta py-3 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Ver reserva
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
