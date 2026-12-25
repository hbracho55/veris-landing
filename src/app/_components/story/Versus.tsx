import type { Titulo } from "./tipos";
import { Titular } from "./StoryPage";
import h from "../../home.module.css";
import s from "./story.module.css";

const n = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Los dos recorridos lado a lado; el largo aparece más lento, a propósito. */
export default function Versus({ titulo, antes, ahora }: {
  titulo: Titulo;
  antes: { titulo: string; pasos: string[] };
  ahora: { titulo: string; pasos: string[] };
}) {
  return (
    <section className={s.versusWrap} id="comparacion">
      <div className={h.section}>
        <div className={s.intro} data-reveal=""><span className={h.tag}>ANTES Y AHORA</span><Titular t={titulo} /></div>
        <div className={s.versus}>
          {[antes, ahora].map((c, k) => (
            <div key={c.titulo} className={`${s.lane} ${k ? s.laneOn : ""}`} data-reveal="">
              <h3>{c.titulo}</h3>
              <ol>{c.pasos.map((p, i) => <li key={p} style={n(i)}>{p}</li>)}</ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
