import Link from "next/link";
import Icon from "./Icon";
import type { Camino } from "./tipos";
import s from "./story.module.css";

const n = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Credencial y permiso, lado a lado y con el mismo peso. */
export default function Caminos({ items, nota }: { items: [Camino, Camino]; nota: string }) {
  return (
    <>
      <div className={s.caminos}>
        {items.map((c, k) => (
          <article key={c.nombre} className={`${s.camino} ${k ? s.caminoAzul : ""}`} data-reveal="" style={{ "--d": `${k * 0.15}s` } as React.CSSProperties}>
            <span className={s.caminoNombre}>{c.nombre}</span>
            <h3>{c.titulo}</h3>
            <p>{c.texto}</p>
            <ol>
              {c.pasos.map((p, i) => (
                <li key={p.titulo} style={n(i)}>
                  <span><Icon name={p.icono} /></span>
                  <div><h4>{p.titulo}</h4><p>{p.texto}</p></div>
                </li>
              ))}
            </ol>
            <div className={s.conviene}><b>Conviene</b> {c.conviene}</div>
            <Link href={c.href} aria-label={`Ver la guía: ${c.nombre.toLowerCase()}`}>Ver la guía <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
      <p className={s.caminosNota} data-reveal="">{nota}</p>
    </>
  );
}
