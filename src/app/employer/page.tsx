import type { Metadata } from "next";
import StoryPage from "../_components/story/StoryPage";
import { employer } from "@/content/historias";

export const metadata: Metadata = {
  title: "Empleadores — Veris",
  description: "Certificados laborales firmados que tus colaboradores llevan en el teléfono y cualquiera comprueba sin llamar a RR.HH.",
};

export default function Page() {
  return <StoryPage data={employer} ruta="/employer" />;
}
