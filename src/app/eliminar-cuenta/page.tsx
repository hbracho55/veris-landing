import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { CORREO, RESPONSABLE } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Eliminar mi cuenta — Veris",
  description:
    "Cómo eliminar tu cuenta de la app de Veris, desde el teléfono o por correo, qué datos se borran y cuáles se conservan.",
};

const SOLICITUD =
  `mailto:${CORREO}?subject=${encodeURIComponent("Eliminar mi cuenta de Veris")}` +
  `&body=${encodeURIComponent("Hola:\n\nQuiero eliminar mi cuenta de Veris y los datos asociados a ella.\n\nEscribo desde el correo con que me registré.\n")}`;

export default function EliminarCuenta() {
  return (
    <LegalPage
      titulo="Eliminar mi cuenta"
      resumen={<>Puedes eliminar tu cuenta de la app «Veris», de {RESPONSABLE}, y los datos asociados a ella. Es gratis y no tienes que dar un motivo.</>}
      secciones={[
        {
          id: "desde-la-app",
          titulo: "Desde la app",
          contenido: (
            <>
              <p>Es la forma más rápida: el borrado se hace en el momento.</p>
              <ol>
                <li>Abre Veris y entra en <strong>Configuraciones</strong>.</li>
                <li>Toca <strong>Eliminar mi cuenta</strong>.</li>
                <li>Lee qué se borra y confirma con tu Face ID o huella.</li>
              </ol>
            </>
          ),
        },
        {
          id: "sin-la-app",
          titulo: "Si ya no tienes la app",
          contenido: (
            <>
              <p>No hace falta que la instales de nuevo. Pídelo por correo:</p>
              <ol>
                <li>
                  Escribe a <a href={SOLICITUD}>{CORREO}</a> <strong>desde el correo con que te registraste</strong>, con
                  el asunto «Eliminar mi cuenta de Veris».
                </li>
                <li>Te respondemos a ese mismo correo, en un máximo de 2 días hábiles, para confirmar que eres tú.</li>
                <li>Cuando confirmes, eliminamos la cuenta en un máximo de 30 días y te avisamos.</li>
              </ol>
              <p>
                Si ya no usas ese correo, escríbenos igual y buscamos otra forma de comprobar que la cuenta es tuya.{" "}
                <strong>Nunca nos envíes tu frase de 12 palabras ni tu PIN:</strong> no los necesitamos y nadie de Veris
                te los va a pedir.
              </p>
            </>
          ),
        },
        {
          id: "que-se-borra",
          titulo: "Qué se borra",
          contenido: (
            <ul>
              <li>Tu nombre, tu correo y tus documentos registrados.</li>
              <li>El resultado de las comprobaciones de identidad y las direcciones IP de tus accesos.</li>
              <li>El registro de tu teléfono para recibir avisos. Una copia puede tardar hasta 30 días en borrarse.</li>
              <li>Si lo haces desde la app, también las credenciales y claves guardadas en ese teléfono.</li>
            </ul>
          ),
        },
        {
          id: "que-pasa",
          titulo: "Qué pasa con tus credenciales y permisos",
          contenido: (
            <ul>
              <li>Tus credenciales quedan revocadas: si alguien intenta usarlas, la verificación falla.</li>
              <li>Tus permisos quedan retirados, y las solicitudes sin responder, cerradas.</li>
            </ul>
          ),
        },
        {
          id: "que-se-conserva",
          titulo: "Qué se conserva",
          contenido: (
            <>
              <p>
                Para facturar a las instituciones, demostrar qué permisos se dieron y prevenir fraude, conservamos lo
                siguiente mientras sea necesario para esos fines:
              </p>
              <ul>
                <li>El historial de credenciales emitidas y verificadas, y los permisos que respondiste. Quedan unidos a tu identificador de Veris, <strong>sin tu nombre, correo ni RUT</strong>.</li>
                <li>Si tu cuenta estaba bloqueada por fraude, un código que permite reconocer tu documento si te registras de nuevo, sin guardar el documento.</li>
                <li>Si una institución te pidió datos y no le respondiste, su solicitud, con el documento que ella escribió y sin relación con tu cuenta.</li>
                <li>El registro técnico de los servidores, que puede incluir tu identificador, tu IP y, en algunos casos, tu RUT.</li>
              </ul>
              <p>
                Las instituciones conservan los datos que ya recibieron, y las de salud, tu ficha clínica. Para
                borrarlos, tienes que pedírselo a ellas.
              </p>
            </>
          ),
        },
        {
          id: "no-se-puede-deshacer",
          titulo: "No se puede deshacer",
          contenido: (
            <p>
              Una cuenta eliminada no se recupera, ni siquiera con tu frase de 12 palabras. Si vuelves a Veris, tendrás
              que registrarte de nuevo y pedir otra vez tus credenciales. Más detalles en la{" "}
              <Link href="/privacidad">política de privacidad</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
