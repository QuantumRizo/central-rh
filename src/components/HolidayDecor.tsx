/*
 * Decoración de temporada navideña. Sólo se muestra del 1 de diciembre al
 * 6 de enero (Día de Reyes); el resto del año estos componentes no renderizan nada.
 */
export function isHolidaySeason(date = new Date()) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

const SEASON = isHolidaySeason();
const FLAKES = 14;
const BULBS = 11;

/** Nieve lenta y discreta; el contenedor padre debe tener position: relative. */
export function Snowfall() {
  if (!SEASON) return null;
  return (
    <div className="holiday-snow" aria-hidden="true">
      {Array.from({ length: FLAKES }, (_, i) => <span key={i} />)}
    </div>
  );
}

/** Serie de foquitos que cuelga de un borde superior. */
export function HolidayLights({ className = "" }: { className?: string }) {
  if (!SEASON) return null;
  return (
    <div className={`holiday-lights ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: BULBS }, (_, i) => <span key={i} />)}
    </div>
  );
}

/** Gorrito navideño que se coloca sobre la esquina superior izquierda del logo. */
export function SantaHat() {
  if (!SEASON) return null;
  return (
    <svg className="santa-hat" viewBox="0 0 64 56" aria-hidden="true">
      <path className="santa-hat-body" d="M9 42C12 22 28 7 47 7c6 0 10 4 10 11-5-3-10-2-12 3-2 6-1 13 1 21Z" />
      <rect className="santa-hat-trim" x="3" y="37" width="48" height="12" rx="6" />
      <circle className="santa-hat-trim" cx="56" cy="19" r="6" />
    </svg>
  );
}
