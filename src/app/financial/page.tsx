import type { Metadata } from "next";
import StoryPage from "../_components/story/StoryPage";
import { financial } from "@/content/historias";

export const metadata: Metadata = {
  title: "Finanzas — Veris",
  description: "Verifica identidad, renta y empleo de tus clientes desde el origen, en segundos y sin revisar PDF.",
};

export default function Page() {
  return <StoryPage data={financial} ruta="/financial" />;
}
