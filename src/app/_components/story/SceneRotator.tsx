"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { portada } from "@/content/portada";
import { describir, Tarjetas } from "./Scene";
import s from "./story.module.css";
import r from "./rotator.module.css";

/**
 * El encabezado de la home: la misma escena de las páginas de industria, que va
 * cambiando sola. El reloj es la barra de la pestaña activa: cuando termina de
 * llenarse, pasa a la siguiente. Así, pausar la barra pausa todo, y con «reducir
 * movimiento» no hay barra y la escena solo cambia si el visitante lo pide.
 */
export default function SceneRotator() {
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [visible, setVisible] = useState(true);
  // Las fotos se piden de a poco: la que se ve, la que sigue y las ya vistas.
  const [listas, setListas] = useState([0, 1]);
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (raiz.current) o.observe(raiz.current);
    return () => o.disconnect();
  }, []);

  const ir = (i: number) => {
    setActual(i);
    setListas((l) => [...new Set([...l, i, (i + 1) % portada.length])]);
  };

  const escena = portada[actual];
  return (
    <div className={`${s.story} ${r.rotador}`} ref={raiz} data-pausa={pausa || !visible}>
      <div className={r.controles} role="group" aria-label="Ejemplos por industria">
        <div className={r.pestanas} onPointerEnter={() => setListas(portada.map((_, i) => i))}>
          {portada.map((e, i) => (
            <button key={e.href} type="button" aria-pressed={i === actual} onClick={() => { ir(i); setPausa(true); }}>
              {e.nombre}
              {i === actual && <i className={r.barra} onAnimationEnd={() => ir((i + 1) % portada.length)} />}
            </button>
          ))}
        </div>
        <Link className={r.ver} href={escena.href} aria-label={`Ver más de ${escena.nombre}`}>Ver más <span aria-hidden="true">→</span></Link>
        <button type="button" className={r.pausa} aria-label={pausa ? "Reanudar los ejemplos" : "Pausar los ejemplos"} onClick={() => setPausa(!pausa)}>
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d={pausa ? "M3 1.5 10.5 6 3 10.5z" : "M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z"} /></svg>
        </button>
      </div>
      <div className={`${s.scene} ${s.onPhoto} ${r.escena}`} role="img" aria-label={describir(escena)}>
        <div className={`${s.scenePhoto} ${r.fotos}`} aria-hidden="true">
          {portada.map((e, i) => listas.includes(i) && (
            <Image key={e.foto} src={e.foto} alt="" fill preload={i === 0} sizes="(max-width: 760px) 100vw, 480px" data-actual={i === actual} />
          ))}
        </div>
        <Tarjetas key={actual} {...escena} sobreFoto />
      </div>
    </div>
  );
}
