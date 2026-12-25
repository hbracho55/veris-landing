import type { Metadata } from "next";
import CodeSample from "../_components/story/CodeSample";
import StoryPage from "../_components/story/StoryPage";
import { issuers } from "@/content/historias";

export const metadata: Metadata = {
  title: "Emisores — Veris",
  description: "Convierte tus certificados en credenciales firmadas que cualquiera comprueba. Emites gratis y recibes el 25% de cada verificación.",
};

const EMITIR = `POST /api/webhooks/credential/tu-institucion
X-Webhook-Signature: sha256=9f2c…

{
  "userId": "12345678-5",
  "credentialTypeCode": "paystub-certificate",
  "data": {
    "renta_liquida": "1450000",
    "empleador": "Empresa Ejemplo S.A."
  }
}`;

export default function Page() {
  return (
    <StoryPage data={issuers} ruta="/issuers">
      <CodeSample
        titulo={["Una llamada desde", "el sistema que ya usas."]}
        puntos={["Uno a uno o la nómina completa", "Cada envío va firmado con tu secreto", "Entorno de pruebas con datos ficticios"]}
        archivo="Emitir una liquidación"
        codigo={EMITIR}
        href="/docs/emisores"
      />
    </StoryPage>
  );
}
