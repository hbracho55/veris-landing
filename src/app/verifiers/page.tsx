import type { Metadata } from "next";
import CodeSample from "../_components/story/CodeSample";
import StoryPage from "../_components/story/StoryPage";
import ValueSection from "../_components/ValueSection";
import { verifiers } from "@/content/historias";

export const metadata: Metadata = {
  title: "Verificadores — Veris",
  description: "Recibe datos firmados, en una credencial o directo de la institución que los tiene, sin revisar PDF ni llamar a nadie.",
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
    <StoryPage data={verifiers} ruta="/verifiers" interactivo={<ValueSection />}>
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
