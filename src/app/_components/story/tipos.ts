/** Contenido de una página de industria o de rol. El diseño vive en StoryPage. */

export type Mini = "alterado" | "llamadas" | "espera" | "copias" | "repetir" | "gratis";

export type Icono =
  | "firma" | "telefono" | "qr" | "check" | "edificio" | "persona" | "dato" | "permiso" | "enlace";

/** Un título en dos partes: la segunda va en color. */
export type Titulo = [string, string];

export interface Escena {
  emisor: string;
  documento: string;
  /** [nombre, valor, ¿se comparte?] */
  campos: [string, string, boolean][];
  receptor: string;
  motivo: string;
}

export interface Caso {
  titulo: string;
  texto: string;
  de: string;
  a: string;
  comparte: string[];
  reserva: string[];
  resultado: string;
  foto?: string;
}

export interface Historia {
  eyebrow: string;
  titulo: Titulo;
  texto: string;
  /** Texto del botón principal; por omisión, «Agendar una demo». */
  accion?: string;
  publico: string[];
  /** Foto del hero. Sin ella se muestra la escena animada. */
  foto?: { src: string; alt: string };
  escena?: Escena;
  problema: {
    titulo: Titulo;
    /** Viñeta animada, o la parte de arriba de una ilustración. */
    items: { mini?: Mini; foto?: string; titulo: string; texto: string }[];
  };
  flujo: {
    titulo: Titulo;
    pasos: { icono: Icono; titulo: string; texto: string }[];
  };
  casos?: { titulo: Titulo; texto: string; items: Caso[] };
  beneficios: {
    titulo: Titulo;
    foto: { src: string; alt: string };
    items: { icono: Icono; titulo: string; texto: string; href?: string; cta?: string }[];
    /** Tarjeta oscura: el 25 % que recibe quien emite, u otra idea central. */
    destacado: { cifra?: number; titulo: string; texto: string; href?: string; cta?: string };
  };
  cierre: { titulo: Titulo; texto: string; notas: string[] };
}
