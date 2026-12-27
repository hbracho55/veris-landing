import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import DemoTrigger from "../DemoTrigger";
import ScrollReveal from "../ScrollReveal";
import Caminos from "./Caminos";
import CaseExplorer from "./CaseExplorer";
import Icon from "./Icon";
import MiniArt from "./MiniArt";
import Scene from "./Scene";
import type { Historia, Paso, Titulo } from "./tipos";
import h from "../../home.module.css";
import s from "./story.module.css";

const d = (i: number) => ({ "--d": `${i * 0.09}s` }) as React.CSSProperties;

const INDUSTRIAS = [
  ["/financial", "Financieras"],
  ["/employer", "Empleadores"],
  ["/healthcare", "Salud"],
  ["/education", "Educación"],
  ["/insurance", "Aseguradoras"],
  ["/realstate", "Inmobiliarias"],
  ["/government", "Gobierno"],
];

const GARANTIAS = [
  ["Cualquier cambio se nota", "El emisor firma cada credencial. Si alguien la altera, la verificación falla."],
  ["La persona elige qué mostrar", "Aprueba campo por campo, y su aprobación queda firmada."],
  ["Veris no guarda el contenido", "Las credenciales viven en el teléfono de cada persona."],
  ["Todo uso deja registro", "Quién consultó, qué campos y cuándo."],
];

export function Titular({ t, nivel = 2 }: { t: Titulo; nivel?: 1 | 2 }) {
  const Tag = nivel === 1 ? "h1" : "h2";
  return <Tag>{t[0]} <br /><em>{t[1]}</em></Tag>;
}

/** El esqueleto común de las páginas de industria y de rol. */
export default function StoryPage({
  data,
  ruta,
  estandares = ["W3C Verifiable Credentials", "SD-JWT", "OpenID Connect"],
  interactivo,
  otras = true,
  children,
}: {
  data: Historia;
  ruta: string;
  estandares?: string[];
  /** Ocupa el lugar de los casos de uso cuando la página no los tiene. */
  interactivo?: ReactNode;
  /** Enlaces a las páginas de industria, al final. */
  otras?: boolean;
  /** Lo propio de la página, entre los beneficios y la seguridad. */
  children?: ReactNode;
}) {
  const { foto, escena, problema, flujo, casos, beneficios, cierre, accion = "Agendar una demo" } = data;
  return (
    <main className={`${h.home} ${s.story}`}>
      <section className={`${h.hero} ${s.hero}`} id="inicio">
        <div className={h.heroGrid} aria-hidden="true" />
        <div className={`${h.heroInner} ${escena ? s.heroSplit : ""} ${escena && foto ? s.heroPhotoSplit : ""}`}>
          <div className={h.heroCopy}>
            <div className={h.eyebrow}><span /> {data.eyebrow}</div>
            <Titular t={data.titulo} nivel={1} />
            <p>{data.texto}</p>
            <div className={h.actions}>
              <DemoTrigger className={h.primary}>{accion} <span aria-hidden="true">↗</span></DemoTrigger>
              <a className={h.secondary} href="#como-funciona">Ver cómo funciona <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          {escena && <Scene {...escena} foto={foto} />}
        </div>
      </section>

      <div className={s.ticker}>
        <span className={s.srOnly}>Pensado para: {data.publico.join(", ")}.</span>
        <div aria-hidden="true">
          {[0, 1, 2, 3].map((v) => <ul key={v}>{data.publico.map((p) => <li key={p}>{p}</li>)}</ul>)}
        </div>
      </div>

      <section className={h.section} id="problema">
        <div className={s.intro} data-reveal=""><span className={h.tag}>EL PROBLEMA</span><Titular t={problema.titulo} /></div>
        <div className={s.pains}>
          {problema.items.map((p, i) => (
            <article key={p.titulo} data-reveal="" style={d(i)}>
              {p.mini && <MiniArt tipo={p.mini} />}
              {p.foto && <div className={s.mini}><Image src={p.foto} alt="" width={960} height={600} sizes="(max-width: 1050px) 100vw, 400px" /></div>}
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.flowWrap} id="como-funciona">
        <div className={h.section}>
          <div className={s.intro} data-reveal=""><span className={`${h.tag} ${s.light}`}>CÓMO FUNCIONA</span><Titular t={flujo.titulo} /></div>
          {flujo.pasos && <Flujo pasos={flujo.pasos} />}
          {flujo.caminos && <Caminos {...flujo.caminos} />}
        </div>
      </section>

      {casos && (
        <section className={s.casesWrap} id="casos">
          <div className={h.section}>
            <div className={h.sectionIntro} data-reveal="">
              <div><span className={h.tag}>CASOS DE USO</span><Titular t={casos.titulo} /></div>
              <p>{casos.texto}</p>
            </div>
            <CaseExplorer casos={casos.items} />
          </div>
        </section>
      )}

      {interactivo}

      <section className={h.section} id="beneficios">
        <div className={s.intro} data-reveal=""><span className={h.tag}>LO QUE CAMBIA</span><Titular t={beneficios.titulo} /></div>
        <div className={s.bento}>
          <figure className={s.photo} data-reveal=""><Image src={beneficios.foto.src} alt={beneficios.foto.alt} width={1920} height={1080} sizes="(max-width: 1050px) 100vw, 780px" /></figure>
          <Destacado {...beneficios.destacado} />
          {beneficios.items.map((b, i) => (
            <article className={s.tile} key={b.titulo} data-reveal="" style={d(i)}>
              <Icon name={b.icono} />
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
              {b.href && <Link href={b.href}>{b.cta} →</Link>}
            </article>
          ))}
        </div>
      </section>

      {children}

      <section className={s.trust} id="seguridad">
        <div className={h.section}>
          <div className={s.intro} data-reveal=""><span className={`${h.tag} ${s.light}`}>SEGURIDAD Y PRIVACIDAD</span><Titular t={["La confianza", "está en el diseño."]} /></div>
          <ul className={s.trustGrid}>
            {GARANTIAS.map(([t, x], i) => <li key={t} data-reveal="" style={d(i)}><h3>{t}</h3><p>{x}</p></li>)}
          </ul>
          <div className={s.standards} data-reveal="">
            {estandares.map((e) => <span key={e}>{e}</span>)}
            <Link href="/docs">Ver la documentación →</Link>
          </div>
        </div>
      </section>

      <section className={h.cta} id="demo" data-reveal="">
        <Titular t={cierre.titulo} />
        <p>{cierre.texto}</p>
        <DemoTrigger className={h.primary}>{accion} <span aria-hidden="true">↗</span></DemoTrigger>
        <div className={h.ctaNote}>{cierre.notas.join(" · ")}</div>
        {otras && <nav className={s.others} aria-label="Otras industrias">
          {INDUSTRIAS.filter(([href]) => href !== ruta).map(([href, t]) => <Link href={href} key={href}>{t}</Link>)}
        </nav>}
      </section>
      <ScrollReveal />
    </main>
  );
}

function Destacado({ cifra, titulo, texto, href, cta }: Historia["beneficios"]["destacado"]) {
  return (
    <article className={s.star} data-reveal="" style={d(1)}>
      {cifra !== undefined && (
        <div className={s.ring}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" pathLength="100" />
            <circle cx="60" cy="60" r="52" pathLength="100" style={{ strokeDasharray: `${cifra} 100` }} />
          </svg>
          <strong>{cifra}%</strong>
        </div>
      )}
      <h3>{titulo}</h3>
      <p>{texto}</p>
      {href && <Link href={href}>{cta} →</Link>}
    </article>
  );
}

function Flujo({ pasos }: { pasos: Paso[] }) {
  return (
    <ol className={s.flow} data-reveal="" style={{ "--n": pasos.length } as React.CSSProperties}>
      {pasos.map((p, i) => (
        <li key={p.titulo} style={{ "--i": i } as React.CSSProperties}>
          <span className={s.node}><Icon name={p.icono} /></span>
          <h3>{p.titulo}</h3>
          <p>{p.texto}</p>
        </li>
      ))}
    </ol>
  );
}
