import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DataPermission from "./_components/DataPermission";
import DemoTrigger from "./_components/DemoTrigger";
import LiveVerify from "./_components/LiveVerify";
import Caminos from "./_components/story/Caminos";
import SceneRotator from "./_components/story/SceneRotator";
import ScrollReveal from "./_components/ScrollReveal";
import ValueSection from "./_components/ValueSection";
import VideoFacade from "./_components/VideoFacade";
import { caminos } from "@/content/portada";
import s from "./home.module.css";
import st from "./_components/story/story.module.css";

export const metadata: Metadata = {
  title: "Veris · Verificación de documentos con credenciales verificables",
};


/** Retraso de la animación de entrada, para escalonar los elementos de una fila. */
const d = (i: number) => ({ "--d": `${i * 0.09}s` }) as React.CSSProperties;

const industries = [
  { n: "01", href: "/financial", img: "/images/industria-financiero.webp", alt: "Bancos, financieras y fintechs: identidad, ingresos y empleo verificados. Apertura digital de cuentas, autorización desde la app, productos según perfil verificado y royalty por verificación." },
  { n: "02", href: "/employer", img: "/images/industria-empleadores.webp", alt: "Empresas e instituciones empleadoras: empleo, renta y antigüedad desde el teléfono. Certificados automáticos, validación sin llamadas a RR.HH., acceso físico y digital y royalty por verificación." },
  { n: "03", href: "/healthcare", img: "/images/industria-salud.webp", alt: "Clínicas, hospitales y laboratorios: documentos firmados e interoperabilidad HL7 FHIR. Recetas, exámenes de laboratorio, licencias médicas, carnets de vacunación, informes clínicos y epicrisis." },
  { n: "04", href: "/education", img: "/images/industria-educacion.webp", alt: "Universidades e instituciones educativas: credenciales académicas que se verifican en segundos. Títulos, certificados de alumno regular y egreso, diplomas de postgrado y acreditación institucional." },
  { n: "05", href: "/insurance", img: "/images/industria-seguros.webp", alt: "Aseguradoras y corredoras de seguros: pólizas y coberturas verificables. Certificados y pólizas digitales, constancias de pago de prima y credenciales de beneficiarios para siniestros." },
  { n: "06", href: "/realstate", img: "/images/industria-inmobiliarias.webp", alt: "Inmobiliarias y corredoras de propiedades: perfil y solvencia verificados desde un QR. Solvencia para arriendos y ventas, precalificación de proyectos, identidad en contratos y acceso a propiedades premium." },
  { n: "07", href: "/government", img: "/images/industria-gobierno.webp", alt: "Sector público e instituciones de gobierno: acreditaciones trazables desde el teléfono. Identidad ciudadana, beneficios y subsidios, trámites municipales digitales y acceso para funcionarios." },
];

export default function Home() {
  return (
    <main className={s.home}>
      <section className={s.hero} id="inicio">
        <div className={s.heroGrid} aria-hidden="true" />
        <div className={`${s.heroInner} ${s.heroScene}`}>
          <div className={s.heroCopy}>
            <div className={s.eyebrow}><span /> Verificación de documentos</div>
            <h1>Deja de revisar documentos manualmente.<br /><em>Verifícalos en segundos.</em></h1>
            <p>Un PDF se puede modificar sin que se note. Con Veris recibes el dato firmado por su origen: la persona te lo presenta en una credencial, o se lo pides con su permiso a la institución que lo tiene.</p>
            <div className={s.actions}>
              <DemoTrigger className={s.primary}>Conoce Veris <span aria-hidden="true">↗</span></DemoTrigger>
              <a className={s.secondary} href="#verificar">Pruébalo en vivo <span aria-hidden="true">→</span></a>
            </div>
            <div className={s.heroNotes}><span>✓ Sin revisión manual</span><span>✓ Verificable desde el origen</span><span>✓ Sin compartir datos de más</span></div>
            <Link className={s.heroIssuer} href="/issuers">¿Emites certificados o constancias? Fírmalos como credenciales verificables <span aria-hidden="true">→</span></Link>
            <a className={`${s.heroIssuer} ${s.heroPermission}`} href="#datos-con-permiso">¿Necesitas un dato que tiene otra institución? Pídelo con permiso de la persona <span aria-hidden="true">→</span></a>
          </div>
          <SceneRotator />
        </div>
        <div className={s.heroBottom}><span>Verificación en segundos, sin revisión manual ni PDFs que se puedan alterar.</span><a href="#como-funciona">Descubre una nueva forma de confiar <span aria-hidden="true">↓</span></a></div>
      </section>

      <div className={s.standards}><span>Confianza construida sobre estándares abiertos</span><div><strong>W3C Verifiable Credentials</strong><span>✳</span><strong>SD-JWT</strong><span>✳</span><strong>Identidad descentralizada</strong></div></div>

      <section className={`${s.section} ${s.problem}`} id="problema">
        <div className={s.sectionIntro} data-reveal="">
          <div><span className={s.tag}>EL PROBLEMA</span><h2>Tomas decisiones críticas con documentos revisados a&nbsp;mano{" "}<br /><em>que podrían estar alterados.</em></h2></div>
          <p>Ya sea que emitas o verifiques documentos, el modelo actual obliga a lo mismo: revisar a mano, llamar, entrar al portal de cada emisor. Y aun con todo ese trabajo, un PDF alterado puede pasar.</p>
        </div>
        <div className={s.pains}>
          <div className={s.pain} data-reveal="" style={d(0)}><Image src="/images/problema-emites.webp" alt="Si emites: tu validador le traspasa el problema a quien verifica, porque cada documento se revisa a mano, sin automatización. Y tus documentos se falsifican sin que lo sepas: tu reputación sufre antes de que te enteres." width={1920} height={1200} sizes="(max-width: 760px) 100vw, 590px" /></div>
          <div className={s.pain} data-reveal="" style={d(1)}><Image src="/images/problema-verificas.webp" alt="Si verificas: validar es manual, documento por documento, y no escala, porque revisar el portal de cada emisor toma tiempo. Y cuando detectas el fraude, ya es tarde: la presión por responder rápido hace que decidas antes de terminar de verificar." width={1920} height={1200} sizes="(max-width: 760px) 100vw, 590px" /></div>
        </div>
      </section>

      <section className={`${st.story} ${st.flowWrap}`} id="como-funciona">
        <div className={s.section}>
          <div className={st.intro} data-reveal=""><span className={`${s.tag} ${st.light}`}>CÓMO FUNCIONA</span><h2>Dos formas de recibir un dato confiable. <br /><em>La persona aprueba en ambas.</em></h2></div>
          <Caminos {...caminos} />
        </div>
      </section>

      <div className={s.liveWrap}><LiveVerify /></div>

      <DataPermission />

      <ValueSection />

      <section className={`${s.section} ${s.videoSection}`} id="video">
        <div className={s.videoRow} data-reveal=""><div><span className={s.tag}>VERIS EN ACCIÓN</span><h3>La confianza, de principio a fin.</h3><p>Descubre cómo se conectan emisores, personas y verificadores.</p></div><div className={s.video}><VideoFacade videoId="1b3VEPeidkk" titulo="Veris — cómo funciona" /></div></div>
      </section>


      <section className={`${s.section} ${s.ecosystem}`} id="ecosistema"><div data-reveal=""><span className={s.tag}>UN ECOSISTEMA. CONFIANZA COMPARTIDA.</span><h2>Cada parte conecta.<br /><em>Todos avanzan.</em></h2></div><div className={s.roles}>{[
        ["▥", "Para organizaciones", "Emite", "Dale a cada credencial el respaldo de tu institución.", "/issuers", "Conocer emisión", "/images/ecosistema-emite-v2.webp"],
        ["◈", "Para quienes deciden", "Verifica", "Comprueba la información que necesitas para dar el siguiente paso.", "/verifiers", "Conocer verificación", "/images/ecosistema-verifica.webp"],
        ["◎", "Para las personas", "Comparte", "Tu información contigo. Compártela cuando tú lo decidas.", "/users", "Conocer la app", "/images/ecosistema-comparte.webp"],
      ].map(([icon, label, title, desc, href, cta, img], i) => img
        ? <Link className={`${s.role} ${s.roleImage}`} href={href} key={href} data-reveal="" style={d(i)}><Image src={img} alt={`${label}: ${title}. ${desc}`} width={1920} height={1080} sizes="(max-width: 760px) 100vw, 400px" /><span className={s.roleCta}>{cta} →</span></Link>
        : <Link className={s.role} href={href} key={href}><span className={s.roleIcon} aria-hidden="true">{icon}</span><span className={s.roleLabel}>{label}</span><h3>{title}<span aria-hidden="true">↗</span></h3><p>{desc}</p><span className={s.roleCta}>{cta} →</span></Link>)}</div></section>

      <section className={s.security} id="seguridad"><div className={s.securityInner}><div className={s.securityMedia} data-reveal=""><Image src="/images/seguridad.webp" alt="Credencial digital con un candado que representa la privacidad por diseño y un sello de verificación que representa la integridad verificable" width={1920} height={1080} sizes="(max-width: 760px) 100vw, 545px" /></div><div data-reveal="" style={d(1)}><span className={s.tag}>LA CONFIANZA ESTÁ EN EL DISEÑO</span><h2>La información es tuya.<br /><em>El control también.</em></h2><p>Comparte evidencia verificable y revela solo lo necesario. La criptografía permite comprobar los datos sin depender de la apariencia de un documento.</p><ul><li>Credenciales con firma digital del emisor</li><li>La persona elige campo por campo qué comparte</li><li>Cada permiso va firmado, tiene plazo y se puede retirar</li><li>Historial de quién consultó qué y cuándo</li><li>Estándares abiertos e interoperabilidad</li></ul><Link href="/docs">Explora la documentación <span aria-hidden="true">↗</span></Link></div></div></section>

      <section className={s.section} id="sectores"><div className={s.sectionIntro} data-reveal=""><div><span className={s.tag}>CONFIANZA QUE SE ADAPTA A TU INDUSTRIA</span><h2>El mismo desafío.<br /><em>Nuevas soluciones.</em></h2></div><p>Donde hay información que validar, hay una mejor forma de avanzar. Encuentra el punto de partida para tu organización.</p></div><div className={s.industries}>{industries.map((i, n) => <Link className={s.industry} href={i.href} key={i.n} data-reveal="" style={d(n % 3)}><Image src={i.img} alt={i.alt} width={1920} height={1080} sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 380px" /></Link>)}</div></section>

      <section className={s.cases} id="casos"><div className={s.section}><div data-reveal=""><span className={s.tag}>MENOS PASOS ENTRE EL DATO Y LA DECISIÓN</span><h2>Imagina todo lo que<br /><em>puedes simplificar.</em></h2></div><div className={s.caseGrid}>{[
        ["FINANZAS", "Del certificado de renta a la evaluación de un crédito.", "Verifica información emitida en origen para respaldar cada evaluación.", "/financial", "/images/caso-finanzas.webp"],
        ["TALENTO", "Del título académico a una nueva oportunidad.", "Comprueba credenciales académicas y laborales durante la contratación.", "/employer", "/images/caso-talento.webp"],
        ["INMOBILIARIAS", "De una carpeta de papeles a las llaves de un hogar.", "Simplifica la validación de empleo e ingresos en una postulación.", "/realstate", "/images/caso-inmobiliarias.webp"],
      ].map(([label,title,desc,href,img], i) => <Link href={href} key={label} className={s.case} data-reveal="" style={d(i)}><Image src={img} alt={`${label.charAt(0)}${label.slice(1).toLowerCase()}: ${title} ${desc}`} width={1920} height={1080} sizes="(max-width: 760px) 100vw, (max-width: 1050px) 33vw, 380px" /></Link>)}</div></div></section>

      <section className={s.cta} id="demo" data-reveal=""><div className={s.ctaSymbol} aria-hidden="true">✳</div><span className={s.tag}>EL SIGUIENTE PASO EMPIEZA CON UNA CONVERSACIÓN</span><h2>Cuéntanos qué documentos verificas hoy.<br /><em>Te mostramos cómo hacerlo en segundos.</em></h2><p>Descubre cómo llevar las credenciales verificables a tu organización.</p><DemoTrigger className={s.primary}>Agendar una demo <span aria-hidden="true">↗</span></DemoTrigger><div className={s.ctaNote}>Conoce la plataforma · Explora tu caso de uso · Prueba en sandbox</div></section>
      <ScrollReveal />
    </main>
  );
}
