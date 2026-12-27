import Link from "next/link";
import s from "./dataPermission.module.css";

/** Solicitud de ejemplo, con los mismos datos que muestra la app al pedir un permiso. */
const CAMPOS = [
  { nombre: "Empleador", marcado: true },
  { nombre: "Sueldo líquido por mes", marcado: true },
  { nombre: "Cargo", marcado: false },
];

/** Lo que controla la persona. Los pasos del recorrido están en «Cómo funciona». */
const CONTROL = [
  ["Sabe quién pide y para qué", "La solicitud dice qué institución pide el dato, cuál lo tiene, para qué se usará y por cuántos días."],
  ["Decide campo por campo", "Aprueba solo lo que quiere compartir. Su aprobación queda firmada con su clave."],
  ["Ve cada consulta", "En la app queda la fecha de cada consulta y qué campos se entregaron."],
  ["Retira el permiso cuando quiera", "Desde ese momento, la consulta siguiente ya no recibe nada."],
];

const TAMBIEN = [
  ["Login sin contraseña", "Tus usuarios entran a tu portal con la app de Veris. Cada portal recibe un identificador distinto, que no sirve para cruzar personas entre sitios.", "/docs/verificacion#login-sin-contrasena", "Ver cómo se integra"],
  ["Un QR que no se puede reutilizar", "Cada verificación usa un código de un solo uso, y la app firma que quien presenta la credencial es su titular.", "/docs/verificacion", "Ver los pasos"],
  ["Borrar la cuenta desde la app", "La persona puede eliminar su cuenta cuando quiera. Sus credenciales quedan revocadas y sus permisos, retirados.", "/eliminar-cuenta", "Ver cómo se borra"],
];

/**
 * El camino con permiso, visto desde la app: qué decide la persona cuando una
 * institución le pide sus datos a otra.
 */
export default function DataPermission() {
  return (
    <section className={s.wrap} id="datos-con-permiso">
      <div className={s.inner}>
        <div className={s.head} data-reveal="">
          <span className={s.tag}>CON PERMISO · ASÍ LO APRUEBA LA PERSONA</span>
          <h2>Pides el dato a quien lo tiene.<br /><em>La persona tiene la última palabra.</em></h2>
          <p>Una inmobiliaria necesita confirmar una renta. En vez de pedir liquidaciones en PDF, se la pide al empleador, y la persona decide desde su teléfono.</p>
        </div>

        <div className={s.grid}>
          <ol className={s.steps} data-reveal="">
            {CONTROL.map(([titulo, texto]) => (
              <li key={titulo}><h3>{titulo}</h3><p>{texto}</p></li>
            ))}
          </ol>

          <figure className={s.phone} data-reveal="" aria-label="Ejemplo de una solicitud de permiso en la app de Veris">
            <div className={s.phoneTop}>Solicitud de permiso</div>
            <strong className={s.who}>Una inmobiliaria</strong>
            <p className={s.ask}>solicita acceder a tus datos</p>
            <dl>
              <div><dt>Los tiene</dt><dd>Tu empleador</dd></div>
              <div><dt>Para</dt><dd>Evaluar un arriendo</dd></div>
              <div><dt>Durante</dt><dd>30 días</dd></div>
            </dl>
            <span className={s.choose}>Elige qué datos compartir</span>
            <ul>
              {CAMPOS.map((c) => (
                <li key={c.nombre} className={c.marcado ? s.on : undefined}>
                  <span aria-hidden="true">{c.marcado ? "✓" : ""}</span>
                  {c.nombre}
                  <small>{c.marcado ? "Se comparte" : "No se comparte"}</small>
                </li>
              ))}
            </ul>
            <div className={s.buttons} aria-hidden="true"><span>Rechazar</span><span>Autorizar</span></div>
          </figure>
        </div>

        <div className={s.note} data-reveal="">
          <p><b>Para datos laborales, académicos, de seguros e inmobiliarios.</b> Los datos de salud usan su propio canal, con el estándar HL7 FHIR. Disponible para pilotos.</p>
          <Link href="/docs/datos-con-permiso">Leer la guía técnica <span aria-hidden="true">→</span></Link>
        </div>

        <div className={s.more}>
          {TAMBIEN.map(([titulo, texto, href, cta]) => (
            <Link href={href} key={titulo} data-reveal="">
              <h3>{titulo}</h3><p>{texto}</p><span>{cta} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
