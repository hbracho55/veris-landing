"use client";
import { useState } from "react";
import s from "./story.module.css";

export interface Ejemplo {
  tipo: string;
  documento: string;
  emisor: string;
  receptor: string;
  campos: [string, string][];
}

/** La persona enciende y apaga datos, y ve al lado lo que recibiría la institución. */
export default function TryShare({ ejemplos }: { ejemplos: Ejemplo[] }) {
  const [k, setK] = useState(0);
  const [elegidos, setElegidos] = useState<number[]>([0]);
  const e = ejemplos[k];
  const visibles = e.campos.filter((_, i) => elegidos.includes(i));
  const faltan = e.campos.length - visibles.length;

  return (
    <div className={s.try} data-reveal="">
      <div className={s.tryMine}>
        <div className={s.kinds}>
          {ejemplos.map((x, i) => (
            <button key={x.tipo} type="button" aria-pressed={i === k} onClick={() => { setK(i); setElegidos([0]); }}>{x.tipo}</button>
          ))}
        </div>
        <strong>{e.documento}</strong>
        <small>Firmado por {e.emisor}</small>
        <ul>
          {e.campos.map(([c, v], i) => (
            <li key={`${k}-${c}`}>
              <label>
                <span>{c}</span><b>{v}</b>
                <input
                  type="checkbox"
                  aria-label={`Compartir ${c.toLowerCase()}`}
                  checked={elegidos.includes(i)}
                  onChange={() => setElegidos((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]))}
                />
                <span className={s.switch} aria-hidden="true" />
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.trySeen} aria-live="polite">
        <small>Lo que recibe</small>
        <strong>{e.receptor}</strong>
        <ul>
          {visibles.map(([c, v]) => <li key={`${k}-${c}`}><span>{c}</span><b>{v}</b></li>)}
        </ul>
        <p>
          {visibles.length === 0
            ? "Nada. Sin tu aprobación no sale ningún dato."
            : faltan === 0
              ? "Todo el documento, porque tú lo decidiste."
              : `${faltan === 1 ? "1 dato se queda" : `${faltan} datos se quedan`} contigo.`}
        </p>
      </div>
    </div>
  );
}
