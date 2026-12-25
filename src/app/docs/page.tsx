import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../_components/story/Icon";
import ScrollReveal from "../_components/ScrollReveal";
import type { Icono } from "../_components/story/tipos";
import h from "../home.module.css";
import s from "../_components/story/story.module.css";

export const metadata: Metadata = {
  title: "Documentación — Veris",
  description:
    "Guías de integración de Veris para instituciones que emiten credenciales verificables y para quienes las verifican o piden datos con permiso.",
};

const GUIAS: { slug: string; icono: Icono; titulo: string; texto: string }[] = [
  { slug: "emisores", icono: "firma", titulo: "Emitir credenciales", texto: "Convierte una liquidación, un certificado o un título en una credencial firmada. Una a una o por nómina." },
  { slug: "verificacion", icono: "check", titulo: "Verificar una credencial", texto: "Los seis pasos de una verificación, los endpoints y las reglas de negocio que puedes aplicar." },
  { slug: "datos-con-permiso", icono: "permiso", titulo: "Pedir datos con permiso", texto: "Consulta un dato a otra institución con el permiso firmado de la persona, sin una credencial de por medio." },
];

const PRONTO = ["Formato del código QR", "Login sin contraseña en detalle", "Políticas y control de acceso", "Estado y revocación"];

export default function DocsIndex() {
  return (
    <main className={`${h.home} ${s.story}`}>
      <section className={`${h.hero} ${s.hero} ${s.heroShort}`}>
        <div className={h.heroGrid} aria-hidden="true" />
        <div className={h.heroInner}>
          <div className={h.heroCopy}>
            <div className={h.eyebrow}><span /> Documentación</div>
            <h1>Integra Veris <br /><em>sin cambiar tu sistema.</em></h1>
            <p>Se conecta por API a lo que ya usas, sin migrar datos.</p>
          </div>
        </div>
      </section>
      <section className={h.section}>
        <div className={s.guides}>
          {GUIAS.map((g, i) => (
            <Link href={`/docs/${g.slug}`} className={s.tile} key={g.slug} data-reveal="" style={{ "--d": `${i * 0.09}s` } as React.CSSProperties}>
              <Icon name={g.icono} />
              <h3>{g.titulo}</h3>
              <p>{g.texto}</p>
              <span>Leer la guía →</span>
            </Link>
          ))}
        </div>
        <div className={s.soon} data-reveal="">
          <strong>En preparación</strong>
          {PRONTO.map((p) => <span key={p}>{p}</span>)}
        </div>
      </section>
      <ScrollReveal />
    </main>
  );
}
