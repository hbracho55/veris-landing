"use client";
import { useEffect, useRef, useState } from "react";
import DemoTrigger from "./DemoTrigger";
import s from "../home.module.css";

/** Minutos que sigue tomando cada documento con Veris: mirar el resultado y decidir. */
const MINUTOS_CON_VERIS = 1;

const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
const entero = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });

/**
 * Lleva un número hasta su valor con una animación corta. Arranca en 0 la
 * primera vez que la calculadora entra en pantalla y después sigue los cambios
 * de los controles. Con «reducir movimiento» muestra el valor directamente.
 */
function useNumeroAnimado(objetivo: number, activo: boolean) {
  const [valor, setValor] = useState(objetivo);
  const actual = useRef(objetivo);

  useEffect(() => {
    const destino = activo ? objetivo : 0;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Bajar a 0 mientras está fuera de pantalla no se anima: nadie lo ve.
    const duracion = reducir || !activo ? 0 : 700;
    const desde = actual.current;
    const inicio = performance.now();
    let frame = 0;
    const paso = (ahora: number) => {
      const t = duracion ? Math.min(1, (ahora - inicio) / duracion) : 1;
      const v = desde + (destino - desde) * (1 - Math.pow(1 - t, 3));
      actual.current = v;
      setValor(v);
      if (t < 1) frame = requestAnimationFrame(paso);
    };
    frame = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(frame);
  }, [objetivo, activo]);

  return valor;
}

type ControlProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
};

function Control({ id, label, value, min, max, step, format, onChange }: ControlProps) {
  return (
    <div className={s.calcControl}>
      <div className={s.calcControlHead}>
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{format(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export default function ValueCalculator() {
  const [documentos, setDocumentos] = useState(400);
  const [minutos, setMinutos] = useState(20);
  const [costoHora, setCostoHora] = useState(12000);
  const [visible, setVisible] = useState(true);
  const raiz = useRef<HTMLDivElement>(null);

  // Si la calculadora carga fuera de pantalla, los resultados parten en 0 y
  // suben al aparecer. Si ya está a la vista, no se anima nada al cargar.
  useEffect(() => {
    const el = raiz.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entrada]) => {
        setVisible(entrada.isIntersecting);
        if (entrada.isIntersecting) observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const minutosAhorrados = Math.max(0, minutos - MINUTOS_CON_VERIS);
  const horasMes = (documentos * minutosAhorrados) / 60;
  const ahorroMes = horasMes * costoHora;

  const horasAnimadas = useNumeroAnimado(horasMes, visible);
  const mesAnimado = useNumeroAnimado(ahorroMes, visible);
  const anioAnimado = useNumeroAnimado(ahorroMes * 12, visible);
  const jornadasAnimadas = useNumeroAnimado(horasMes / 8, visible);

  return (
    <div className={s.calc} ref={raiz} data-reveal="">
      <div className={s.calcInputs}>
        <span className={s.compareLabel}>Esto te ahorras</span>
        <h3>Calcúlalo con los datos de tu proceso.</h3>
        <Control
          id="calc-documentos"
          label="Documentos que verificas al mes"
          value={documentos}
          min={10}
          max={5000}
          step={10}
          format={(n) => entero.format(n)}
          onChange={setDocumentos}
        />
        <Control
          id="calc-minutos"
          label="Minutos de revisión manual por documento"
          value={minutos}
          min={2}
          max={120}
          step={1}
          format={(n) => `${n} min`}
          onChange={setMinutos}
        />
        <Control
          id="calc-costo"
          label="Costo por hora de quien revisa"
          value={costoHora}
          min={5000}
          max={40000}
          step={500}
          format={(n) => clp.format(n)}
          onChange={setCostoHora}
        />
      </div>

      <div className={s.calcResults}>
        <div className={s.calcBig}>
          <span>Ahorro estimado al año</span>
          <strong>{clp.format(anioAnimado)}</strong>
        </div>
        <div className={s.calcStats}>
          <div><strong>{clp.format(mesAnimado)}</strong><span>al mes</span></div>
          <div><strong>{entero.format(horasAnimadas)} h</strong><span>de revisión liberadas al mes</span></div>
          <div><strong>{entero.format(jornadasAnimadas)}</strong><span>jornadas de 8 horas al mes</span></div>
        </div>
        <p className={s.calcNote}>
          Estimación con tus datos: supone {MINUTOS_CON_VERIS} minuto por documento con Veris, para revisar el resultado y decidir.
          No incluye el costo del fraude que se evita ni la tarifa de Veris.
        </p>
        <DemoTrigger className={s.primary}>Quiero ver mi caso <span aria-hidden="true">↗</span></DemoTrigger>
      </div>
    </div>
  );
}
