import Link from "next/link";
import type { Titulo } from "./tipos";
import { Titular } from "./StoryPage";
import h from "../../home.module.css";
import s from "./story.module.css";

/** Colorea lo justo: el método y los valores entre comillas. */
function pinta(linea: string) {
  return linea.split(/(^(?:GET|POST)\b|:\s*"[^"]*")/).map((t, i) => {
    if (/^(GET|POST)$/.test(t)) return <em key={i}>{t}</em>;
    if (/^:\s*"/.test(t)) return <mark key={i}>{t}</mark>;
    return t;
  });
}

/** Un ejemplo real de la API. Lo que se muestra aquí debe calzar con /docs. */
export default function CodeSample({ titulo, puntos, archivo, codigo, href }: {
  titulo: Titulo;
  puntos: string[];
  archivo: string;
  codigo: string;
  href: string;
}) {
  return (
    <section className={h.section} id="integracion">
      <div className={s.code}>
        <div data-reveal="">
          <span className={h.tag}>INTEGRACIÓN</span>
          <Titular t={titulo} />
          <ul>{puntos.map((p) => <li key={p}>{p}</li>)}</ul>
          <Link href={href}>Ver la guía completa →</Link>
        </div>
        <div className={s.terminal} data-reveal="">
          <header><i /><i /><i /><span>{archivo}</span></header>
          <pre tabIndex={0} aria-label={archivo}>
            {codigo.split("\n").map((l, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>{l ? pinta(l) : " "}</span>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}
