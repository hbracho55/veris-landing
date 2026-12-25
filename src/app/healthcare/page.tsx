import type { Metadata } from "next";
import StoryPage from "../_components/story/StoryPage";
import { healthcare } from "@/content/historias";

export const metadata: Metadata = {
  title: "Salud — Veris",
  description: "Interoperabilidad clínica con HL7 FHIR R4 y documentos de salud verificables, con el permiso del paciente.",
};

export default function Page() {
  return <StoryPage data={healthcare} ruta="/healthcare" estandares={["HL7 FHIR R4", "W3C Verifiable Credentials", "SD-JWT"]} />;
}
