import { useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

const guestName = "María Fernanda Valero Murcia";

function formatBookingCode(id) {
  if (!id) return "HB-29481";
  const raw = id.replace(/-/g, "").toUpperCase();
  if (raw.startsWith("HB")) return `HB-${raw.slice(2)}`;
  return `HB-${raw}`;
}

export default function Validation() {
  const { bookingId } = useParams();
  const code = formatBookingCode(bookingId);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-16">
      <div className="animate-fade-in w-full max-w-md">
        <div className="rounded-[2rem] bg-white px-8 py-12 text-center shadow-card ring-1 ring-ink/[0.04]">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sage/12 text-sage">
            <CheckCircle2 size={56} strokeWidth={1.15} />
          </div>
          <h1 className="mt-8 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            RESERVA VALIDADA
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            La reserva ha sido confirmada exitosamente.
          </p>

          <dl className="mt-10 space-y-4 border-t border-cream pt-10 text-left text-sm">
            <div className="flex justify-between gap-4 border-b border-cream pb-4">
              <dt className="text-ink/45">Código</dt>
              <dd className="font-mono font-semibold text-ink">{code}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-cream pb-4">
              <dt className="text-ink/45">Huésped</dt>
              <dd className="max-w-[55%] text-right font-medium text-ink">{guestName}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-cream pb-4">
              <dt className="text-ink/45">Habitación</dt>
              <dd className="font-medium text-ink">Sencilla</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-cream pb-4">
              <dt className="text-ink/45">Check-in</dt>
              <dd className="font-medium text-ink">19 Mayo 2026</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-cream pb-4">
              <dt className="text-ink/45">Check-out</dt>
              <dd className="font-medium text-ink">28 Mayo 2026</dd>
            </div>
            <div className="flex justify-between gap-4 pt-1">
              <dt className="text-ink/45">Estado</dt>
              <dd>
                <span className="rounded-full bg-sage/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sage">
                  CONFIRMADA
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <p className="mt-8 text-center text-xs text-ink/40">Hostal Babylon · Validación oficial</p>
      </div>
    </div>
  );
}
