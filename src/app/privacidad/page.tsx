import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { CORREO, RESPONSABLE } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Política de privacidad — Veris",
  description:
    "Qué datos usa la app de Veris, para qué, con quién se comparten, cuánto tiempo se guardan y cómo pedir que se borren.",
};

/* Cada fila sale de lo que guardan hoy los servicios. Si cambia el código, cambia aquí. */
const DATOS = [
  ["Nombre, apellidos y correo", "Crear tu cuenta y enviarte el código de verificación", "Mientras tengas cuenta"],
  ["Número, país y tipo de tu documento de identidad (en Chile, el RUT)", "Saber que las credenciales que recibes son tuyas y que las solicitudes de permiso te lleguen a ti", "Mientras tengas cuenta"],
  ["Resultado de las comprobaciones de identidad, con la dirección IP y el tipo de teléfono con que te registraste", "Saber cuánta confianza da tu registro y prevenir suplantaciones", "Mientras tengas cuenta"],
  ["Tu identificador de Veris y tu clave pública", "Comprobar que eres tú quien firma. La clave privada nunca sale de tu teléfono", "Mientras tengas cuenta; el identificador queda en el historial"],
  ["Código del teléfono para enviarte avisos", "Avisarte de una credencial nueva o de una solicitud", "Mientras tengas cuenta; una copia, hasta 30 días"],
  ["Accesos a tu cuenta, con la dirección IP", "Proteger tu cuenta", "La IP, mientras tengas cuenta"],
  ["Historial de credenciales: tipo, institución, fecha y qué campos se mostraron, sin su contenido", "Saber si una credencial sigue vigente, facturar a las instituciones y prevenir fraude", "Se conserva sin tu nombre ni tu RUT"],
  ["Permisos que diste o rechazaste: quién pidió, a quién, qué datos, para qué y hasta cuándo", "Entregar solo lo que aprobaste y poder demostrarlo", "Se conserva sin tu nombre ni tu RUT"],
  ["Intentos fallidos de obtener una credencial, con tu RUT", "Frenar a quien prueba con documentos ajenos", "Cerca de un día"],
  ["Código de verificación del correo", "Confirmar que el correo es tuyo", "5 minutos"],
];

const PERMISOS = [
  ["Cámara", "Leer códigos QR, leer en el teléfono los datos impresos al reverso de tu cédula y tomar las fotos de tu rostro."],
  ["NFC", "Leer el chip de tu documento de identidad."],
  ["Face ID o huella", "Abrir la app y confirmar lo que compartes. Lo comprueba tu teléfono: Veris no recibe tu huella ni los datos de Face ID."],
  ["Avisos", "Avisarte de credenciales y solicitudes. Puedes desactivarlos en los ajustes del teléfono."],
];

export default function Privacidad() {
  return (
    <LegalPage
      titulo="Política de privacidad"
      resumen="Aquí explicamos qué datos usan la app de Veris y este sitio, para qué, con quién se comparten y cómo pedir que se borren."
      secciones={[
        {
          id: "resumen",
          titulo: "Lo principal",
          contenido: (
            <ul>
              <li>Tus credenciales se guardan cifradas <strong>en tu teléfono</strong>. Veris no guarda una copia.</li>
              <li>Veris sí guarda los datos de tu cuenta: nombre, correo, documento de identidad y un historial de actividad.</li>
              <li>Al registrarte, la foto del chip de tu cédula y las fotos de tu rostro se envían a un servicio de Microsoft para comprobar que eres tú. Veris no las guarda.</li>
              <li>No vendemos tus datos ni los usamos para publicidad.</li>
              <li>Puedes <Link href="/eliminar-cuenta">eliminar tu cuenta</Link> cuando quieras.</li>
            </ul>
          ),
        },
        {
          id: "responsable",
          titulo: "Quién es responsable",
          contenido: (
            <p>
              La app «Veris» y este sitio son de <strong>{RESPONSABLE}</strong>, en Chile, que responde por el uso de
              los datos que se describen aquí. Para cualquier consulta sobre privacidad, escribe a{" "}
              <a href={`mailto:${CORREO}`}>{CORREO}</a>.
            </p>
          ),
        },
        {
          id: "en-tu-telefono",
          titulo: "Qué se queda en tu teléfono",
          contenido: (
            <>
              <p>Esto se guarda cifrado en tu teléfono, y Veris no puede leerlo:</p>
              <ul>
                <li>tus credenciales y su contenido;</li>
                <li>tu clave privada, tu PIN y tu frase de recuperación de 12 palabras;</li>
                <li>el historial que ves en la app.</li>
              </ul>
              <p>
                Si haces un respaldo, el archivo sale cifrado con una frase que solo tú conoces, y tú decides dónde
                guardarlo. Si pierdes el teléfono y no tienes tu frase de recuperación, no podemos recuperar tu cuenta.
              </p>
            </>
          ),
        },
        {
          id: "que-guardamos",
          titulo: "Qué guarda Veris en sus servidores",
          contenido: (
            <>
              <div className="dk-table-scroll">
                <table>
                  <thead><tr><th>Dato</th><th>Para qué</th><th>Cuánto tiempo</th></tr></thead>
                  <tbody>
                    {DATOS.map(([dato, uso, plazo]) => (
                      <tr key={dato}><td>{dato}</td><td data-col="Para qué">{uso}</td><td data-col="Cuánto tiempo">{plazo}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Los servidores llevan además un registro técnico para detectar fallas y abusos. Puede incluir tu
                identificador de Veris, tu dirección IP y, en algunos casos, tu RUT.
              </p>
            </>
          ),
        },
        {
          id: "identidad",
          titulo: "Cómo comprobamos tu identidad",
          contenido: (
            <>
              <p>
                Nadie debería poder registrarse con tu documento. Por eso, al crear tu cuenta o agregar un documento,
                la app te pide:
              </p>
              <ul>
                <li><strong>Leer el chip de tu cédula</strong>, que incluye tus datos y tu foto. Veris los recibe para comprobar que los firmó el Registro Civil, y no guarda los archivos del chip.</li>
                <li><strong>Tomarte fotos del rostro</strong>, para compararlas con la foto del chip y comprobar que estás frente a la cámara.</li>
                <li><strong>Consultar tu RUT, nombre y fecha de nacimiento</strong> en el Registro Civil.</li>
              </ul>
              <p>
                Por ahora, la única forma de crear una cuenta es leer el chip con un teléfono que tenga NFC. No
                aceptamos una foto de la cédula, porque no da suficiente seguridad de que el documento sea auténtico.
              </p>
              <p>
                Tu rostro es un dato sensible. Las fotos pasan por los servidores de Veris, que no las guardan, hacia
                un servicio de Microsoft Azure que compara los rostros. Según Microsoft, las fotos no se guardan después
                del análisis, y los datos que se calculan a partir de ellas se borran en un máximo de 24 horas.
              </p>
              <p>
                Veris guarda tu RUT y el resultado: si cada comprobación se superó o no. No usamos tu rostro para otra
                cosa, ni para publicidad.
              </p>
            </>
          ),
        },
        {
          id: "con-quien",
          titulo: "Con quién se comparten",
          contenido: (
            <>
              <h3>Con las instituciones que tú apruebas</h3>
              <ul>
                <li><strong>Cuando muestras una credencial,</strong> la institución recibe los campos que elegiste. Pasan por Veris para comprobar la firma, y no los guardamos.</li>
                <li><strong>Cuando una institución le pide tus datos a otra,</strong> solo se entregan los que aprobaste. Viajan cifrados y Veris no puede leerlos.</li>
                <li><strong>En salud,</strong> los datos clínicos usan otro canal, sin ese cifrado de extremo a extremo. Si tu institución de salud usa el servicio de Veris para compartir fichas, Veris guarda esos datos por encargo de ella, junto con tu RUT y el registro de quién los consultó.</li>
                <li><strong>Cuando pides una credencial,</strong> la institución que la emite recibe tu documento de identidad para encontrarte en sus registros. El contenido pasa por Veris, que lo firma y te lo entrega. Si tu teléfono no está disponible, espera hasta 10 minutos; después no queda una copia.</li>
              </ul>
              <p>
                Cada institución responde por los datos que recibe, con su propia política de privacidad. Retirar un
                permiso evita consultas nuevas, pero no borra lo que ya recibió.
              </p>
              <h3>Con los servicios que usa Veris</h3>
              <ul>
                <li><strong>Microsoft Azure:</strong> comparación del rostro.</li>
                <li><strong>Registro Civil,</strong> o un proveedor que lo consulta: validación de tu identidad.</li>
                <li><strong>Apple y Google:</strong> envío de avisos y comprobación de que la app y el teléfono son auténticos. La app también usa una herramienta de Google que lee textos y códigos QR en el propio teléfono y puede enviarle datos técnicos de su funcionamiento.</li>
                <li><strong>Un proveedor de correo:</strong> envío de códigos de verificación.</li>
              </ul>
              <p>
                Algunos de estos servicios pueden procesar los datos fuera de Chile. También entregaremos datos si una
                autoridad lo ordena conforme a la ley.
              </p>
            </>
          ),
        },
        {
          id: "permisos",
          titulo: "Permisos que pide la app",
          contenido: (
            <ul>
              {PERMISOS.map(([permiso, uso]) => (
                <li key={permiso}><strong>{permiso}:</strong> {uso}</li>
              ))}
            </ul>
          ),
        },
        {
          id: "seguridad",
          titulo: "Cómo protegemos los datos",
          contenido: (
            <p>
              Las comunicaciones entre la app y Veris van cifradas. Tus credenciales están protegidas por la biometría
              de tu teléfono, y cada acción importante lleva tu firma. Ningún sistema es infalible: si ocurre un
              incidente que afecte tus datos, te avisaremos al correo de tu cuenta.
            </p>
          ),
        },
        {
          id: "borrado",
          titulo: "Cuánto se guardan y cómo borrarlos",
          contenido: (
            <p>
              Los datos de tu cuenta se guardan mientras la tengas. Al eliminarla se borran tu nombre, tu correo y tus
              documentos, y se conserva un historial sin ellos. En{" "}
              <Link href="/eliminar-cuenta">Eliminar mi cuenta</Link> están los pasos y el detalle de lo que se borra y
              lo que se conserva.
            </p>
          ),
        },
        {
          id: "derechos",
          titulo: "Tus derechos",
          contenido: (
            <>
              <p>
                La Ley 19.628 te permite preguntar qué datos tuyos tenemos, corregirlos, pedir que se borren o que se
                bloqueen, y retirar tu consentimiento. Es gratis.
              </p>
              <p>
                Escribe a <a href={`mailto:${CORREO}`}>{CORREO}</a> desde el correo de tu cuenta. Te respondemos en un
                máximo de 2 días hábiles. Si no lo hacemos, la ley te permite acudir al juzgado civil.
              </p>
            </>
          ),
        },
        {
          id: "edad",
          titulo: "Menores de edad",
          contenido: (
            <p>
              La app es para personas mayores de 18 años. Si sabes que un menor creó una cuenta, escríbenos y la
              eliminamos.
            </p>
          ),
        },
        {
          id: "sitio",
          titulo: "Este sitio web",
          contenido: (
            <p>
              Si pides una demo, recibimos por correo tu nombre, correo, cargo, institución e interés, y los usamos para
              contactarte. El envío lo hace Resend. El sitio está alojado en Vercel, que nos entrega estadísticas de
              visitas sin identificarte. Usa tipografías de Google y, si hay videos, YouTube: al cargarlos, tu navegador se conecta con Google, que puede usar sus propias cookies cuando reproduces un video.
            </p>
          ),
        },
        {
          id: "cambios",
          titulo: "Cambios a esta política",
          contenido: (
            <p>
              Si cambiamos algo importante, lo avisaremos en la app o por correo antes de aplicarlo. La fecha de la
              última versión está al comienzo de esta página.
            </p>
          ),
        },
      ]}
    />
  );
}
