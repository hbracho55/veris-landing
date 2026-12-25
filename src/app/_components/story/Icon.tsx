import type { Icono } from "./tipos";

const TRAZOS: Record<Icono, React.ReactNode> = {
  firma: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 16c1.5-3 2.5-3 3 0s1.5 1 3-1" /></>,
  telefono: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>,
  qr: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><path d="M14 14h2v2M20 14v6h-6M17 18v-1" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.7 2.7L16 9.5" /></>,
  edificio: <><path d="M4 21h16M5 9.5h14L12 4z" /><path d="M7 9.5V18M12 9.5V18M17 9.5V18M5 18h14" /></>,
  persona: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" /></>,
  dato: <><path d="M4 6h16M4 12h10M4 18h7" /><path d="m15.5 17 2 2 3.5-4" /></>,
  permiso: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5" /></>,
  enlace: <><circle cx="5.5" cy="12" r="2.5" /><circle cx="18.5" cy="6" r="2.5" /><circle cx="18.5" cy="18" r="2.5" /><path d="m7.8 11 8.4-4M7.8 13l8.4 4" /></>,
};

export default function Icon({ name }: { name: Icono }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {TRAZOS[name]}
    </svg>
  );
}
