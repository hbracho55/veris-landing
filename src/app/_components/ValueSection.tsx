import ValueCalculator from "./ValueCalculator";
import s from "../home.module.css";

const d = (i: number) => ({ "--d": `${i * 0.09}s` }) as React.CSSProperties;

/** Revisar a mano o verificar con Veris, y la calculadora. En la home y en Verificadores. */
export default function ValueSection() {
  return (
    <section className={`${s.section} ${s.value}`} id="valor">
      <div className={s.sectionIntro} data-reveal="">
        <div><span className={s.tag}>EL VALOR EN TU OPERACIÓN</span><h2>Así revisas hoy.<br /><em>Así verificas con Veris.</em></h2></div>
        <p>Compara tu proceso actual con la verificación desde el origen, y calcula con tus propios datos cuánto tiempo y dinero se va hoy en revisar documentos a mano.</p>
      </div>
      <div className={s.compare}>
        <div className={`${s.compareCol} ${s.compareBefore}`} data-reveal="" style={d(0)}>
          <span className={s.compareLabel}>Así es hoy</span>
          <ol>
            <li><b>Recibes un PDF</b> por correo o en un portal.</li>
            <li><b>Lo revisas a mano:</b> formato, sellos, datos.</li>
            <li><b>Confirmas con el emisor:</b> llamas, escribes o entras a su portal.</li>
            <li><b>Esperas la respuesta,</b> a veces por días.</li>
            <li><b>Decides con dudas,</b> porque un PDF se puede alterar sin que se note.</li>
          </ol>
          <div className={s.compareFoot}><span>Tiempo por documento</span><strong>Minutos u horas</strong></div>
        </div>
        <div className={s.compareArrow} aria-hidden="true">→</div>
        <div className={`${s.compareCol} ${s.compareAfter}`} data-reveal="" style={d(1)}>
          <span className={s.compareLabel}>Así es con Veris</span>
          <ol>
            <li><b>La persona presenta su credencial</b> desde su teléfono, escaneando un QR.</li>
            <li><b>Veris comprueba la firma del emisor</b> y que ningún dato cambió.</li>
            <li><b>Recibes solo lo que necesitas,</b> verificado desde el origen.</li>
            <li><b>Decides con certeza,</b> sin llamadas ni portales.</li>
          </ol>
          <div className={s.compareFoot}><span>Tiempo por documento</span><strong>Segundos</strong></div>
        </div>
      </div>
      <ValueCalculator />
    </section>
  );
}
