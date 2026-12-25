"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Caso } from "./tipos";
import s from "./story.module.css";

const SEGUNDOS = 7;

/**
 * Los casos de uso, uno a la vez: qué dato viaja, de quién a quién, y qué se
 * queda con la persona. En computador avanza solo, mientras está en
 * pantalla y nadie lo toca.
 */
export default function CaseExplorer({ casos }: { casos: Caso[] }) {
  const [activo, setActivo] = useState(0);
  const [auto, setAuto] = useState(false);
  const [encima, setEncima] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const tocado = useRef(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    // En pantallas chicas el alto cambia con cada caso y movería lo que se está leyendo.
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1050px)").matches) return;
    const o = new IntersectionObserver(
      ([e]) => setAuto(e.isIntersecting && !tocado.current),
      { threshold: 0.4 },
    );
    if (raiz.current) o.observe(raiz.current);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || encima) return;
    const t = setTimeout(() => setActivo((i) => (i + 1) % casos.length), SEGUNDOS * 1000);
    return () => clearTimeout(t);
  }, [auto, encima, activo, casos.length]);

  const elegir = (i: number) => {
    tocado.current = true;
    setAuto(false);
    setActivo(i);
    tabs.current[i]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };
  const conTeclado = (e: React.KeyboardEvent) => {
    const paso = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const i = (activo + paso + casos.length) % casos.length;
    elegir(i);
    tabs.current[i]?.focus();
  };

  const c = casos[activo];
  return (
    <div
      className={s.explorer}
      ref={raiz}
      data-reveal=""
      onMouseEnter={() => setEncima(true)}
      onMouseLeave={() => setEncima(false)}
      onFocus={() => setEncima(true)}
      onBlur={() => setEncima(false)}
    >
      <div className={s.tabs} role="tablist" aria-label="Casos de uso" onKeyDown={conTeclado}>
        {casos.map((x, i) => (
          <button
            key={x.titulo}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`caso-${i}`}
            aria-selected={i === activo}
            aria-controls="caso-panel"
            tabIndex={i === activo ? 0 : -1}
            className={i === activo ? s.tabOn : undefined}
            onClick={() => elegir(i)}
          >
            {x.titulo}
            {i === activo && auto && !encima && (
              <span className={s.progress} style={{ animationDuration: `${SEGUNDOS}s` }} />
            )}
          </button>
        ))}
      </div>
      <div className={s.panel} role="tabpanel" id="caso-panel" aria-labelledby={`caso-${activo}`}>
        <div className={s.panelBody} key={activo}>
          {c.foto && <div className={s.casePhoto}><Image src={c.foto} alt="" width={1920} height={1080} sizes="(max-width: 1050px) 100vw, 800px" /></div>}
          <p className={s.panelText}>{c.texto}</p>
          <div className={s.route}>
            <span><small>Lo firma</small>{c.de}</span>
            <i aria-hidden="true"><u /></i>
            <span><small>Lo recibe</small>{c.a}</span>
          </div>
          <div className={s.data}>
            <div>
              <small>Se comparte</small>
              <ul className={s.yes}>{c.comparte.map((x, i) => <li key={x} style={{ "--i": i } as React.CSSProperties}>{x}</li>)}</ul>
            </div>
            <div>
              <small>Se queda con la persona</small>
              <ul className={s.no}>{c.reserva.map((x, i) => <li key={x} style={{ "--i": i + 2 } as React.CSSProperties}>{x}</li>)}</ul>
            </div>
          </div>
          <p className={s.result}>{c.resultado}</p>
        </div>
      </div>
    </div>
  );
}
