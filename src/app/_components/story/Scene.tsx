import type { Escena } from "./tipos";
import s from "./story.module.css";

const paso = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * La idea de Veris en una imagen: de la credencial solo cruzan los datos que la
 * persona eligió, y quien los recibe ve que el emisor los firmó.
 */
export default function Scene({ emisor, documento, campos, receptor, motivo }: Escena) {
  const compartidos = campos.filter(([, , si]) => si);
  const ocultos = campos.filter(([, , si]) => !si).map(([k]) => k);
  return (
    <div
      className={s.scene}
      role="img"
      aria-label={`Ejemplo. ${receptor} recibe de la credencial «${documento}», firmada por ${emisor}, solo ${compartidos.map(([k]) => k.toLowerCase()).join(" y ")}. No recibe ${ocultos.map((k) => k.toLowerCase()).join(" ni ")}.`}
    >
      <div className={s.card} aria-hidden="true">
        <div className={s.cardTop}><span>{emisor}</span><i>Firmada</i></div>
        <strong>{documento}</strong>
        <ul>
          {campos.map(([k, v, si], i) => (
            <li key={k} className={si ? s.rowOn : s.rowOff} style={paso(i)}>
              <span>{k}</span><b>{si ? v : "Reservado"}</b><i>{si ? "✓" : ""}</i>
            </li>
          ))}
        </ul>
      </div>
      <svg className={s.wire} viewBox="0 0 110 150" aria-hidden="true">
        <path d="M4 6C70 6 96 50 96 146" />
        <circle r="4"><animateMotion dur="2.6s" repeatCount="indefinite" path="M4 6C70 6 96 50 96 146" /></circle>
      </svg>
      <div className={s.receipt} aria-hidden="true">
        <span className={s.receiptWho}>{receptor}</span>
        <p>{motivo}</p>
        <ul>
          {compartidos.map(([k, v], i) => (
            <li key={k} style={paso(i)}><span>{k}</span><b>{v}</b></li>
          ))}
        </ul>
        <div className={s.seal}><i>✓</i> Firma del emisor comprobada</div>
      </div>
    </div>
  );
}
