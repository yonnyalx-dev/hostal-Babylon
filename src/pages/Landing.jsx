import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Wifi,
  Coffee,
  Laptop,
  Trees,
  Headphones,
  Quote,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeading from "../components/SectionHeading";
import { normalizeBookingCodeInput } from "../constants/booking";

const rooms = [
  {
    title: "Habitación Sencilla",
    price: "Desde 89€ / noche",
    desc: "Ideal para el viajero independiente. Cama cómoda, escritorio y luz natural.",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  },
  {
    title: "Habitación Doble",
    price: "Desde 124€ / noche",
    desc: "Espacio amplio para dos, ropa de cama premium y detalles de diseño cálido.",
    img: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80",
  },
  {
    title: "Suite con balcón",
    price: "Desde 189€ / noche",
    desc: "Vistas urbanas, zona lounge y balcón privado para desconectar con estilo.",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
];

const services = [
  { icon: Wifi, label: "WiFi gratis" },
  { icon: Coffee, label: "Desayuno incluido" },
  { icon: Laptop, label: "Coworking" },
  { icon: Trees, label: "Terraza" },
  { icon: Headphones, label: "Recepción 24h" },
];

const testimonials = [
  {
    name: "Elena R.",
    role: "Madrid",
    text: "Un refugio silencioso en plena ciudad. El equipo fue impecable y el desayuno, memorable.",
  },
  {
    name: "James T.",
    role: "Londres",
    text: "Diseño impecable y sensación de hogar. Volvería sin pensarlo dos veces.",
  },
  {
    name: "Sofía M.",
    role: "Buenos Aires",
    text: "La terraza al atardecer es magia. Hostal boutique de verdad, no solo en el nombre.",
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const slug = normalizeBookingCodeInput(code);
    if (slug) {
      setError(null);
      navigate(`/reserva/${slug}`);
      return;
    }
    setError("ingrese un codigo valido");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar transparent />

      <section className="relative flex min-h-[92vh] items-end justify-center overflow-hidden pb-24 pt-32 sm:items-center sm:pb-32">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-ink/30" />
        </div>

        <div className="animate-fade-in relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-white/80">
            Barcelona · Sant Martí
          </p>
          <h1 className="font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
            HOSTAL BABYLON
          </h1>
          <p className="mx-auto mt-6 max-w-lg font-sans text-lg text-white/90 sm:text-xl">
            Tu hogar, donde sea.
          </p>
          <form
            id="confirmar-reserva"
            onSubmit={handleSubmit}
            className="scroll-mt-28 mx-auto mt-10 max-w-md rounded-3xl border border-white/20 bg-black/25 p-6 shadow-lift backdrop-blur-md sm:scroll-mt-32 sm:p-8"
          >
            <label htmlFor="codigo-reserva" className="sr-only">
              Código de Reserva
            </label>
            <input
              id="codigo-reserva"
              name="codigo-reserva"
              type="text"
              autoComplete="off"
              placeholder="Código de Reserva"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? "error-codigo-reserva" : undefined}
              className="w-full rounded-2xl border border-white/25 bg-white/95 px-4 py-3.5 text-center text-sm font-medium text-ink placeholder:text-ink/40 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            <button
              type="submit"
              className="mt-4 w-full rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-terracotta shadow-soft transition-all hover:scale-[1.02] hover:bg-cream active:scale-[0.98]"
            >
              Confirmar reserva
            </button>
            {error && (
              <p id="error-codigo-reserva" className="mt-3 text-sm font-medium text-red-200" role="alert">
                {error}
              </p>
            )}
          </form>
        </div>
      </section>

      <section id="sobre" className="scroll-mt-24 bg-cream px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow="Sobre nosotros"
            title="Una pausa cálida en Barcelona"
            subtitle="Ubicado en Sant Martí, Barcelona, Hostal Babylon ofrece una experiencia cálida, moderna y cómoda para viajeros de todo el mundo."
          />
        </div>
      </section>

      <section id="habitaciones" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Estancias"
            title="Habitaciones pensadas para descansar"
            subtitle="Tres propuestas con la misma filosofía: calma, diseño y confort."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {rooms.map((room) => (
              <article
                key={room.title}
                className="group overflow-hidden rounded-3xl bg-cream shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={room.img}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-semibold text-ink">{room.title}</h3>
                  <p className="mt-2 text-sm font-medium text-terracotta">{room.price}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink/65">{room.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className="scroll-mt-24 bg-cream px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Servicios"
            title="Todo lo esencial, elevado"
            subtitle="Comodidades que esperarías de un hotel boutique, con alma de hostal."
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {services.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-terracotta">
                  <Icon size={26} strokeWidth={1.5} />
                </span>
                <p className="mt-4 text-sm font-medium text-ink">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Testimonios"
            title="Historias de quienes ya se quedaron"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="relative rounded-3xl border border-cream bg-cream/50 p-8 shadow-soft transition-all duration-300 hover:border-terracotta/20 hover:shadow-card"
              >
                <Quote className="absolute right-6 top-6 text-terracotta/25" size={36} />
                <p className="relative text-sm leading-relaxed text-ink/75">&ldquo;{t.text}&rdquo;</p>
                <footer className="mt-6 border-t border-ink/10 pt-6">
                  <p className="font-serif text-lg font-semibold text-ink">{t.name}</p>
                  <p className="text-xs uppercase tracking-wider text-ink/45">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
