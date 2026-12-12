"use client";
import { useEffect } from "react";

/**
 * Hace aparecer con una animación los elementos marcados con `data-reveal`
 * cuando entran en pantalla. El retraso de cada uno sale de la variable CSS
 * `--d`, para escalonar las tarjetas de una misma fila.
 *
 * Solo oculta lo que al cargar está bajo el borde de la pantalla: lo visible
 * no parpadea, y sin JavaScript o con «reducir movimiento» todo se ve normal.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const pendientes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    for (const el of pendientes) el.dataset.reveal = "pending";

    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          (entrada.target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(entrada.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    for (const el of pendientes) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return null;
}
