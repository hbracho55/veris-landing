import Image from "next/image";
import type { Escena } from "./tipos";
import s from "./story.module.css";

const paso = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Lo que muestra la escena, dicho en palabras para quien no la ve. */
export function describir({ emisor, documento, campos, receptor }: Escena) {
  const nombres = (si: boolean) => campos.filter((c) => c[2] === si).map(([k]) => k.toLowerCase());
  return `Ejemplo. ${receptor} recibe de la credencial «${documento}», firmada por ${emisor}, solo ${nombres(true).join(" y ")}. No recibe ${nombres(false).join(" ni ")}.`;
}

/** La credencial, el hilo y lo que recibe el otro lado. Van dentro de «scene». */
export function Tarjetas({ emisor, documento, campos, receptor, motivo, sobreFoto }: Escena & { sobreFoto?: boolean }) {
  const compartidos = campos.filter(([, , si]) => si);
  const [caja, hilo] = sobreFoto
    ? ["0 0 130 90", "M2 8C80 8 118 30 118 88"]
    : ["0 0 110 150", "M4 6C70 6 96 50 96 146"];
  return (
    <>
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
      <svg className={s.wire} viewBox={caja} aria-hidden="true">
        <path d={hilo} />
        <circle r="4"><animateMotion dur="2.6s" repeatCount="indefinite" path={hilo} /></circle>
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
    </>
  );
}

/**
 * La idea de Veris en una imagen: de la credencial solo cruzan los datos que la
 * persona eligió, y quien los recibe ve que el emisor los firmó.
 */
export default function Scene({ foto, ...escena }: Escena & { foto?: { src: string; alt: string } }) {
  return (
    <div className={`${s.scene} ${foto ? s.onPhoto : ""}`} role="img" aria-label={foto ? `${foto.alt}. ${describir(escena)}` : describir(escena)}>
      {foto && (
        <div className={s.scenePhoto} aria-hidden="true">
          <Image src={foto.src} alt="" fill preload sizes="(max-width: 760px) 100vw, 480px" />
        </div>
      )}
      <Tarjetas {...escena} sobreFoto={!!foto} />
    </div>
  );
}
