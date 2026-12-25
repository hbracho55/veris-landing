import type { Mini } from "./tipos";
import s from "./story.module.css";

const n = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Una viñeta por problema. Son decorativas: el texto de la tarjeta ya lo dice. */
export default function MiniArt({ tipo }: { tipo: Mini }) {
  return <div className={s.mini} aria-hidden="true">{ARTE[tipo]}</div>;
}

const ARTE: Record<Mini, React.ReactNode> = {
  alterado: (
    <div className={s.doc}>
      <span className={s.docLine} /><span className={s.docLine} />
      <div className={s.monto}><b>$ 850.000</b><b>$ 1.850.000</b></div>
      <span className={s.docTag}>PDF · sin rastro del cambio</span>
    </div>
  ),
  llamadas: (
    <div className={s.calls}>
      {["Confirmar cargo", "Confirmar renta", "Confirmar fecha"].map((t, i) => (
        <div key={t} style={n(i)}><i /><span>{t}</span><em><u /><u /><u /></em></div>
      ))}
    </div>
  ),
  espera: (
    <div className={s.days}>
      {["L", "M", "M", "J", "V", "L", "M", "M", "J", "V"].map((d, i) => <span key={i} style={n(i)}>{d}</span>)}
      <small>Esperando respuesta</small>
    </div>
  ),
  copias: (
    <div className={s.copies}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={n(i)}><span /><span /><span /></div>)}
    </div>
  ),
  repetir: (
    <div className={s.again}>
      {["Ventanilla 1", "Ventanilla 2", "Ventanilla 3"].map((t, i) => (
        <div key={t} style={n(i)}><span>{t}</span><i>Mismo papel</i></div>
      ))}
    </div>
  ),
  gratis: (
    <div className={s.free}>
      <div className={s.freeBars}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <span key={i} style={n(i)} />)}</div>
      <div><small>Consultas a tus datos</small><b>Ingresos: $ 0</b></div>
    </div>
  ),
};
