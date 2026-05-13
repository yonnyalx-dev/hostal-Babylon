/** Slug de URL de la reserva ficticia (ej. /reserva/HB29481) */
export const VALID_BOOKING_SLUG = "HB29481";

/**
 * Normaliza el texto del usuario al slug comparable.
 * Acepta variantes como "HB-29481", "hb 29481", espacios, etc.
 * @returns {string|null} El slug si coincide con la reserva válida; si no, null.
 */
export function normalizeBookingCodeInput(value) {
  if (value == null || typeof value !== "string") return null;
  const compact = value.trim().replace(/\s+/g, "").toUpperCase();
  if (!compact) return null;
  const withHb = compact.replace(/^HB-/, "HB");
  if (!/^HB\d+$/.test(withHb)) return null;
  return withHb === VALID_BOOKING_SLUG ? VALID_BOOKING_SLUG : null;
}
