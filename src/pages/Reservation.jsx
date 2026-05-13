import { CheckCircle2, User, Mail, Phone, Globe2, CalendarDays, Moon } from "lucide-react";
import Navbar, { Logo } from "../components/Navbar";
import { FooterCompact } from "../components/Footer";

const BOOKING_DISPLAY = "HB-29481";
const ISSUE_DATE = "20-04-2026";
const VERIFY_CODE = "7a3d9f21";

const guest = {
  name: "María Fernanda Valero Murcia",
  email: "vmari4527@gmail.com",
  phone: "04247290206",
  nationality: "Venezolana",
};

const pricing = {
  perNight: 96,
  nights: 9,
  touristTax: 9,
};

const subtotal = pricing.perNight * pricing.nights;
const total = subtotal + pricing.touristTax;

export default function Reservation() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar bookingCode={BOOKING_DISPLAY} issueDate={ISSUE_DATE} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="animate-fade-in overflow-hidden rounded-[2rem] bg-white shadow-card">
          <div className="border-b border-cream bg-gradient-to-br from-cream/80 to-white px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <Logo />
                <p className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">HOSTAL BABYLON</p>
                <p className="mt-1 text-sm text-ink/55">Tu hogar, donde sea.</p>
              </div>
              <div className="sm:hidden">
                <p className="text-xs text-ink/50">Código de reserva</p>
                <p className="font-mono text-lg font-semibold">{BOOKING_DISPLAY}</p>
                <p className="mt-1 text-xs text-ink/45">Fecha de emisión: {ISSUE_DATE}</p>
              </div>
            </div>
          </div>

          <div className="px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col items-center text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage/15 text-sage">
                <CheckCircle2 size={48} strokeWidth={1.25} />
              </span>
              <h1 className="mt-6 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                RESERVA CONFIRMADA
              </h1>
              <p className="mt-3 max-w-md text-ink/65">Gracias por elegir Hostal Babylon</p>
              <p className="mt-4 font-serif text-lg italic text-terracotta/90">&ldquo;Viaja ligero, vive más.&rdquo;</p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
              <div className="space-y-8">
                <section>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-ink/45">Datos del huésped</h2>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4">
                      <User className="mt-0.5 shrink-0 text-terracotta" size={20} />
                      <div>
                        <p className="text-xs text-ink/45">Nombre</p>
                        <p className="font-medium text-ink">{guest.name}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4">
                      <Mail className="mt-0.5 shrink-0 text-terracotta" size={20} />
                      <div>
                        <p className="text-xs text-ink/45">Correo</p>
                        <a href={`mailto:${guest.email}`} className="font-medium text-ink hover:text-terracotta">
                          {guest.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4">
                      <Phone className="mt-0.5 shrink-0 text-terracotta" size={20} />
                      <div>
                        <p className="text-xs text-ink/45">Teléfono</p>
                        <p className="font-medium text-ink">{guest.phone}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4">
                      <Globe2 className="mt-0.5 shrink-0 text-terracotta" size={20} />
                      <div>
                        <p className="text-xs text-ink/45">Nacionalidad</p>
                        <p className="font-medium text-ink">{guest.nationality}</p>
                      </div>
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-ink/45">Check-in / Check-out</h2>
                  <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
                    {[
                      { label: "Check-in", value: "19 MAYO 2026", icon: CalendarDays },
                      { label: "Check-out", value: "28 MAYO 2026", icon: CalendarDays },
                      { label: "Noches", value: String(pricing.nights), icon: Moon },
                    ].map(({ label, value, icon: Icon }) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-cream bg-cream/40 p-4 text-center transition-shadow hover:shadow-soft sm:p-5"
                      >
                        <Icon className="mx-auto text-terracotta/80" size={22} strokeWidth={1.5} />
                        <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-ink/45 sm:text-xs">
                          {label}
                        </p>
                        <p className="mt-1 font-serif text-base font-semibold leading-tight text-ink sm:text-lg">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-ink/45">Detalles de la reserva</h2>
                  <dl className="mt-4 space-y-3 rounded-2xl border border-cream bg-white p-5 shadow-soft">
                    <div className="flex justify-between gap-4 text-sm">
                      <dt className="text-ink/50">Tipo de habitación</dt>
                      <dd className="font-medium text-ink">Sencilla</dd>
                    </div>
                    <div className="flex justify-between gap-4 text-sm">
                      <dt className="text-ink/50">Huéspedes</dt>
                      <dd className="font-medium text-ink">1 adulto</dd>
                    </div>
                    <div className="flex justify-between gap-4 text-sm">
                      <dt className="text-ink/50">Desayuno</dt>
                      <dd className="font-medium text-sage">Incluido</dd>
                    </div>
                    <div className="border-t border-cream pt-3 text-sm">
                      <dt className="text-ink/50">Política</dt>
                      <dd className="mt-1 leading-relaxed text-ink/75">
                        Cancelación gratuita hasta 48 horas antes del check-in
                      </dd>
                    </div>
                  </dl>
                </section>

                <section>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-ink/45">Resumen de pago</h2>
                  <div className="mt-4 rounded-2xl border border-cream bg-cream/50 p-6">
                    <dl className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-ink/55">Precio por noche</dt>
                        <dd>{pricing.perNight}€</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-ink/55">Noches</dt>
                        <dd>{pricing.nights}</dd>
                      </div>
                      <div className="flex justify-between border-t border-ink/10 pt-3">
                        <dt className="text-ink/55">Subtotal</dt>
                        <dd className="font-medium">{subtotal}€</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-ink/55">Tasa turística</dt>
                        <dd>{pricing.touristTax}€</dd>
                      </div>
                      <div className="flex justify-between border-t border-ink/15 pt-4 font-serif text-xl font-semibold">
                        <dt>TOTAL</dt>
                        <dd>{total}€</dd>
                      </div>
                    </dl>
                    <p className="mt-5 text-center text-sm font-semibold text-sage">Pagado en su totalidad</p>
                  </div>
                </section>
              </div>

              <div className="space-y-8">
                <div className="overflow-hidden rounded-3xl shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85"
                    alt="Habitación sencilla moderna"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>

                <div className="rounded-3xl bg-sage/15 p-6 text-center ring-1 ring-sage/25">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage">Reserva 100% confirmada</p>
                  <p className="mt-3 text-sm text-ink/70">Tu reserva ha sido confirmada y garantizada.</p>
                  <p className="mt-4 text-xs text-ink/45">Código de verificación</p>
                  <p className="font-mono text-lg font-semibold tracking-wide text-ink">{VERIFY_CODE}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FooterCompact extras={["WiFi gratis"]} />
    </div>
  );
}
