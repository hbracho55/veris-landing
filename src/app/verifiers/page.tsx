import type { Metadata } from "next";
import CodeSample from "../_components/story/CodeSample";
import StoryPage from "../_components/story/StoryPage";
import Versus from "../_components/story/Versus";
import { verifiers } from "@/content/historias";

export const metadata: Metadata = {
  title: "Verificadores — Veris",
  description: "Recibe datos firmados por quien los emitió y decide en segundos, sin revisar PDF ni llamar a nadie.",
};

const VERIFICAR = `POST /auth-session/init
{ "credentialType": "income-certificate" }

GET /auth-session/{sessionId}/status
{
  "status": "authenticated",
  "issuer": "did:web:emisor.institucion.cl",
  "claims": {
    "employer": "Empresa Ejemplo S.A.",
    "income": "1450000"
  }
}`;

export default function Page() {
  return (
    <StoryPage data={verifiers} ruta="/verifiers">
      <Versus
        titulo={["El mismo dato.", "Dos caminos muy distintos."]}
        antes={{ titulo: "Con un PDF", pasos: ["Pides el documento", "Esperas a que lo envíen", "Lo revisas a simple vista", "Llamas para confirmar", "Guardas una copia completa", "Decides, y aún con dudas"] }}
        ahora={{ titulo: "Con una credencial", pasos: ["La persona escanea y aprueba", "La firma se comprueba sola", "Decides con el dato confirmado"] }}
      />
      <CodeSample
        titulo={["Dos llamadas.", "Una respuesta clara."]}
        puntos={["API REST y OpenID Connect", "Si algo no coincide, te dice qué campo", "Entorno de pruebas con credenciales ficticias"]}
        archivo="Verificar una renta"
        codigo={VERIFICAR}
        href="/docs/verificacion"
      />
    </StoryPage>
  );
}
