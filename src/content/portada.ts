import type { Camino, Escena } from "@/app/_components/story/tipos";

/** Escenas del encabezado de la home, en el orden en que aparecen. */
export interface EscenaPortada extends Escena {
  nombre: string;
  href: string;
  foto: string;
}

export const portada: EscenaPortada[] = [
  {
    nombre: "Financieras",
    href: "/financial",
    foto: "/images/financial-hero-foto-v3.webp",
    emisor: "Su empleador",
    documento: "Certificado de renta",
    campos: [["Renta líquida", "$ 1.450.000", true], ["Contrato", "Indefinido", true], ["Cargo", "", false], ["Descuentos", "", false]],
    receptor: "Un banco",
    motivo: "evalúa un crédito",
  },
  {
    nombre: "Empleadores",
    href: "/employer",
    foto: "/images/employer-hero-foto.webp",
    emisor: "Su empresa",
    documento: "Certificado laboral",
    campos: [["Contrato", "Indefinido", true], ["Antigüedad", "3 años", true], ["Renta", "", false], ["Cargo", "", false]],
    receptor: "Una financiera",
    motivo: "confirma el empleo",
  },
  {
    nombre: "Salud",
    href: "/healthcare",
    foto: "/images/healthcare-hero-foto.webp",
    emisor: "Su clínica",
    documento: "Permiso del paciente",
    campos: [["Alergias", "Autorizado", true], ["Vacunas", "Autorizado", true], ["Diagnósticos", "", false], ["Laboratorio", "", false]],
    receptor: "Otro prestador",
    motivo: "atiende al paciente",
  },
  {
    nombre: "Educación",
    href: "/education",
    foto: "/images/education-hero-foto.webp",
    emisor: "Su universidad",
    documento: "Título profesional",
    campos: [["Título", "Ing. Civil", true], ["Año", "2026", true], ["Notas", "", false], ["RUT", "", false]],
    receptor: "Una empresa",
    motivo: "contrata a un profesional",
  },
  {
    nombre: "Aseguradoras",
    href: "/insurance",
    foto: "/images/insurance-hero-foto.webp",
    emisor: "Su empleador",
    documento: "Certificado laboral",
    campos: [["Renta", "$ 1.450.000", true], ["Contrato", "Indefinido", true], ["Empleador", "", false], ["Cargo", "", false]],
    receptor: "Una aseguradora",
    motivo: "cotiza un seguro",
  },
  {
    nombre: "Inmobiliarias",
    href: "/realstate",
    foto: "/images/realstate-hero-foto.webp",
    emisor: "Su empleador",
    documento: "Certificado laboral",
    campos: [["Renta", "$ 1.450.000", true], ["Contrato", "Indefinido", true], ["Cargo", "", false], ["Descuentos", "", false]],
    receptor: "Una corredora",
    motivo: "evalúa un arriendo",
  },
  {
    nombre: "Gobierno",
    href: "/government",
    foto: "/images/government-hero-foto.webp",
    emisor: "Un ministerio",
    documento: "Beneficio social",
    campos: [["Programa", "Vigente", true], ["Comuna", "Valparaíso", true], ["Ingresos", "", false], ["Domicilio", "", false]],
    receptor: "Un municipio",
    motivo: "resuelve un beneficio",
  },
];

/** «Cómo funciona» en la home: los dos caminos, contados para quien no conoce Veris. */
export const caminos: { items: [Camino, Camino]; nota: string } = {
  items: [
    {
      nombre: "Con credencial",
      titulo: "La persona presenta el dato.",
      texto: "Lo lleva en su teléfono, firmado por quien lo emitió.",
      pasos: [
        { icono: "firma", titulo: "Una institución lo firma", texto: "Convierte un certificado o un título en una credencial." },
        { icono: "telefono", titulo: "La persona lo guarda en la app", texto: "Y lo usa todas las veces que lo necesite." },
        { icono: "qr", titulo: "Escanea tu QR y aprueba", texto: "Elige qué campos te muestra y cuáles no." },
        { icono: "check", titulo: "Recibes el dato comprobado", texto: "Si alguien cambió algo, la verificación falla." },
      ],
      conviene: "para lo que se presenta muchas veces: títulos, certificados, liquidaciones.",
      href: "/docs/verificacion",
    },
    {
      nombre: "Con permiso",
      titulo: "La institución entrega el dato.",
      texto: "Sale directo del sistema de quien lo tiene, sin emitir nada antes.",
      pasos: [
        { icono: "enlace", titulo: "Pides el dato a quien lo tiene", texto: "Dices para qué lo necesitas y por cuántos días." },
        { icono: "persona", titulo: "La persona lo aprueba en la app", texto: "Elige qué campos autoriza y firma." },
        { icono: "edificio", titulo: "La institución comprueba la firma", texto: "Y entrega solo lo que la persona aprobó." },
        { icono: "check", titulo: "Recibes el dato de hoy", texto: "Firmado y cifrado para ti. Veris no puede leerlo." },
      ],
      conviene: "para lo que cambia y hay que saber al día: contrato, sueldo, matrícula vigente.",
      href: "/docs/datos-con-permiso",
    },
  ],
  nota: "Datos con permiso está disponible para pilotos.",
};
