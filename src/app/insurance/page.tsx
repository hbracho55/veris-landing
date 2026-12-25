import type { Metadata } from "next";
import StoryPage from "../_components/story/StoryPage";
import { insurance } from "@/content/historias";

export const metadata: Metadata = {
  title: "Aseguradoras — Veris",
  description: "Cotiza y contrata con identidad, ingresos y empleo verificados desde el origen.",
};

export default function Page() {
  return <StoryPage data={insurance} ruta="/insurance" />;
}
