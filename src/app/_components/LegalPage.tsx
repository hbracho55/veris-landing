import { docsStyles } from "../docs/docsStyles";

/** Quién responde por los datos. Aparece en la privacidad y en el borrado de cuenta. */
export const RESPONSABLE = "Héctor Bracho";
export const CORREO = "contacto@verisprotocol.cl";
export const ACTUALIZADO = "23 de diciembre de 2026";

type Seccion = { id: string; titulo: string; contenido: React.ReactNode };

/* La barra de navegación es fija: el título y los saltos dejan su espacio. En el
   teléfono, cada fila de la tabla se apila con el nombre de su columna. */
const estilos = `
.legal .dk-top{padding-top:7.5rem}
.legal .dk-prose h2{scroll-margin-top:8rem}
.legal .dk-prose section:first-child h2{margin-top:0}
@media (max-width:700px){
  .legal thead{display:none}
  .legal table,.legal tbody,.legal tr,.legal td{display:block}
  .legal tr{padding:.9rem 1rem;border-bottom:1px solid var(--rule)}
  .legal tbody tr:last-child{border-bottom:none}
  .legal .dk-prose td{padding:0;border:none}
  .legal td:first-child{font-weight:700;color:var(--navy)}
  .legal td+td{margin-top:.4rem}
  .legal td+td::before{content:attr(data-col) ": ";color:var(--ink-2);font-weight:600}
}
`;

/** Página legal: índice a la izquierda y texto a la derecha, como las guías. */
export default function LegalPage({
  titulo,
  resumen,
  secciones,
}: {
  titulo: string;
  resumen: React.ReactNode;
  secciones: Seccion[];
}) {
  return (
    <>
      <style>{docsStyles + estilos}</style>
      <main className="dk-wrap legal">
        <header className="dk-top">
          <h1 className="dk-h1">{titulo}</h1>
          <p className="dk-lede">{resumen}</p>
          <p className="dk-lede" style={{ fontSize: ".9rem" }}>Última actualización: {ACTUALIZADO}</p>
        </header>
        <div className="dk-doc">
          <nav className="dk-side" aria-label="Contenido de la página">
            <div className="dk-side-title">En esta página</div>
            {secciones.map((s) => (
              <a href={`#${s.id}`} key={s.id}>{s.titulo}</a>
            ))}
          </nav>
          <article className="dk-prose">
            {secciones.map((s) => (
              <section key={s.id}>
                <h2 id={s.id}>{s.titulo}</h2>
                {s.contenido}
              </section>
            ))}
          </article>
        </div>
      </main>
    </>
  );
}
