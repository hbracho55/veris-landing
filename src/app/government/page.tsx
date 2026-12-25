import type { Metadata } from "next";
import StoryPage from "../_components/story/StoryPage";
import { government } from "@/content/historias";

export const metadata: Metadata = {
  title: "Sector público — Veris",
  description: "Acreditaciones digitales que las personas llevan en el teléfono y presentan sin repetir trámites.",
};

export default function Page() {
  return <StoryPage data={government} ruta="/government" />;
}
