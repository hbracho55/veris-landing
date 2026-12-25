import type { Metadata } from "next";
import StoryPage, { Titular } from "../_components/story/StoryPage";
import TryShare, { type Ejemplo } from "../_components/story/TryShare";
import { users } from "@/content/historias";
import h from "../home.module.css";
import s from "../_components/story/story.module.css";

export const metadata: Metadata = {
  title: "Personas — Veris",
  description: "Lleva tus documentos en el teléfono y muestra solo el dato que te piden. Gratis para las personas.",
};

const EJEMPLOS: Ejemplo[] = [
  { tipo: "Trabajo", documento: "Certificado laboral", emisor: "tu empleador", receptor: "Una corredora de propiedades", campos: [["Contrato", "Indefinido"], ["Antigüedad", "3 años"], ["Renta líquida", "$ 1.450.000"], ["Cargo", "Analista"]] },
  { tipo: "Estudios", documento: "Título profesional", emisor: "tu universidad", receptor: "Una empresa que contrata", campos: [["Título", "Ingeniería Civil"], ["Año", "2022"], ["Promedio", "5,8"], ["Institución", "Universidad Ejemplo"]] },
  { tipo: "Salud", documento: "Receta médica", emisor: "tu médico", receptor: "Una farmacia", campos: [["Medicamento", "Amoxicilina"], ["Dosis", "500 mg"], ["Vigencia", "31/01/2027"], ["Diagnóstico", "Bronquitis"]] },
  { tipo: "Identidad", documento: "Credencial de identidad", emisor: "Veris, desde el chip de tu cédula", receptor: "Un servicio en línea", campos: [["Nombre", "Camila Soto"], ["Nacionalidad", "Chilena"], ["Nacimiento", "14/05/1994"], ["RUT", "12.345.678-5"]] },
];

const FAQS = [
  { q: "¿Veris es gratis para mí?", a: "Sí. No tiene costo, suscripción ni publicidad. Pagan las instituciones que verifican tus credenciales." },
  { q: "¿Mis documentos de salud son realmente privados?", a: "Tus credenciales de salud se guardan en tu teléfono, no en los servidores de Veris, y tú decides a quién se las muestras. La clínica que las emitió conserva su propia ficha, como siempre. Si autorizas a una institución de salud a pedirle datos a otra, esos datos pasan por Veris para llegar a destino, y solo los que aprobaste." },
  { q: "¿Qué pasa si la institución que necesito no usa Veris todavía?", a: "Por ahora tendrás que hacer ese trámite como siempre. Veris está en etapa de pilotos y solo funciona con las instituciones que se integran. Si quieres que una se sume, cuéntanos cuál." },
  { q: "¿Pueden falsificar mis credenciales?", a: "Pueden intentarlo, pero se nota. Cada credencial lleva la firma de quien la emitió, y cualquier cambio la invalida. Una credencial alterada no pasa la verificación." },
  { q: "¿Qué pasa si pierdo el teléfono?", a: "Nadie puede usar tu app de Veris sin tu autenticación biométrica. Para recuperar tu cuenta en otro teléfono necesitas tu frase de recuperación de 12 palabras: anótala en papel y guárdala en un lugar seguro, porque Veris no tiene una copia." },
  { q: "¿Puedo compartir solo una parte de mi información?", a: "Sí, campo por campo. Puedes mostrar tu empleador y no tu cargo, por ejemplo." },
  { q: "¿Una institución puede pedirle mis datos a otra?", a: "Solo si tú lo apruebas. Te llega una solicitud a la app con quién pide, a quién, qué datos, para qué y por cuántos días. Eliges qué campos compartes y tu aprobación queda firmada. Después ves cada consulta y puedes retirar el permiso cuando quieras." },
  { q: "¿Qué necesito para crear mi cuenta?", a: "Ser mayor de 18 años, tener tu cédula de identidad chilena vigente y un teléfono con NFC y con huella o Face ID. La app lee el chip de la cédula para comprobar que es auténtica y que es tuya. Por ahora es la única forma de registrarse: no aceptamos una foto de la cédula." },
  { q: "¿Puedo borrar mi cuenta?", a: "Sí, desde la configuración de la app. Se borran tus datos de la cuenta, tus credenciales quedan revocadas y tus permisos, retirados. No se puede deshacer. Las instituciones conservan los datos que ya recibieron, y Veris guarda un registro de actividad sin tu nombre ni tu RUT." },
];

export default function Page() {
  return (
    <StoryPage
      data={users}
      ruta="/users"
      otras={false}
      interactivo={
        <section className={s.casesWrap} id="usos">
          <div className={h.section}>
            <div className={h.sectionIntro} data-reveal="">
              <div><span className={h.tag}>PRUÉBALO</span><Titular t={["Enciende un dato.", "Mira lo que ve el otro."]} /></div>
              <p>Así se comparte en la app de Veris: tú eliges, campo por campo.</p>
            </div>
            <TryShare ejemplos={EJEMPLOS} />
          </div>
        </section>
      }
    >
      <section className={h.section} id="preguntas">
        <div className={s.faq}>
          <div className={s.intro} data-reveal=""><span className={h.tag}>PREGUNTAS FRECUENTES</span><Titular t={["Lo que más", "nos preguntan."]} /></div>
          <div data-reveal="">
            {FAQS.map((f) => <details key={f.q} name="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>
    </StoryPage>
  );
}
