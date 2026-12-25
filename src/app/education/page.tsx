import type { Metadata } from "next";
import StoryPage from "../_components/story/StoryPage";
import { education } from "@/content/historias";

export const metadata: Metadata = {
  title: "Educación — Veris",
  description: "Títulos y certificados académicos firmados por tu institución, que un empleador verifica en segundos.",
};

export default function Page() {
  return <StoryPage data={education} ruta="/education" />;
}
