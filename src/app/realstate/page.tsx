import type { Metadata } from "next";
import StoryPage from "../_components/story/StoryPage";
import { realstate } from "@/content/historias";

export const metadata: Metadata = {
  title: "Inmobiliarias — Veris",
  description: "Confirma renta, empleo e identidad de un postulante en segundos, sin carpetas ni llamadas.",
};

export default function Page() {
  return <StoryPage data={realstate} ruta="/realstate" />;
}
