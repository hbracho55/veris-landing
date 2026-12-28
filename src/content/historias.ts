import type { Historia } from "@/app/_components/story/tipos";

/*
 * El contenido de las páginas de industria y de rol.
 *
 * Reglas: frases cortas, trato de «tú», y ninguna cifra ni promesa que no
 * podamos demostrar. Los casos muestran datos que se comparten campo por campo.
 */

const REGALIA = {
  cifra: 25,
  titulo: "Emitir también te genera ingresos.",
  texto: "Emites gratis. Paga quien verifica, y tú recibes el 25% de cada verificación.",
};

const PILOTO = ["Piloto sin costo de implementación", "Entorno de pruebas", "Soporte técnico"];

export const financial: Historia = {
  eyebrow: "Bancos y financieras",
  titulo: ["Tu cliente dice cuánto gana.", "Ahora puede demostrarlo."],
  texto: "Recibe identidad, renta y empleo firmados por quien los emitió. Sin PDF que revisar ni llamadas que hacer.",
  publico: ["Bancos", "Fintech y neobancos", "Cooperativas de ahorro", "Cajas de compensación", "Plataformas de crédito"],
  foto: {
    src: "/images/financial-hero-foto-v3.webp",
    alt: "Clienta sonriendo mientras mira su teléfono en una sucursal bancaria",
  },
  escena: {
    emisor: "Su empleador",
    documento: "Certificado de renta",
    campos: [["Renta líquida", "$ 1.450.000", true], ["Contrato", "Indefinido", true], ["Cargo", "", false], ["Descuentos", "", false]],
    receptor: "Tu banco",
    motivo: "recibe solo lo que tu cliente eligió",
  },
  problema: {
    titulo: ["Evalúas con documentos", "que cualquiera puede editar."],
    items: [
      { foto: "/images/financial-problema-fraude-v3.webp", titulo: "Una liquidación se altera en minutos", texto: "A simple vista, la falsa y la verdadera son iguales." },
      { foto: "/images/financial-problema-procesos-v3.webp", titulo: "Revisar a mano no escala", texto: "Cada documento suma horas o días a la evaluación." },
      { foto: "/images/financial-problema-abandono-v3.webp", titulo: "Los buenos clientes se cansan", texto: "Cada archivo que pides es una razón para irse a otro banco." },
    ],
  },
  flujo: {
    titulo: ["De la solicitud a la decisión,", "en cuatro pasos."],
    pasos: [
      { icono: "qr", titulo: "Tu pantalla muestra un QR", texto: "Lo genera el Verifier, en tu portal o en la sucursal." },
      { icono: "telefono", titulo: "El cliente lo escanea", texto: "Con la app de Veris. Ve qué pides y aprueba campo por campo." },
      { icono: "firma", titulo: "Veris comprueba", texto: "La firma del emisor, la vigencia y que nada cambió." },
      { icono: "check", titulo: "Tú decides", texto: "Tu sistema recibe datos verificados y aplica tus reglas." },
    ],
  },
  casos: {
    titulo: ["Elige un caso.", "Mira qué dato viaja."],
    texto: "El banco recibe lo que necesita para decidir. Lo demás se queda en el teléfono del cliente.",
    items: [
      { titulo: "Solicitud de crédito", foto: "/images/financial-caso-credito.webp", texto: "Renta y empleo confirmados en origen, dentro de la misma evaluación.", de: "Su empleador", a: "Tu banco", comparte: ["Renta líquida", "Tipo de contrato", "Antigüedad"], reserva: ["Cargo", "Descuentos", "Domicilio"], resultado: "Evalúas con tus criterios de siempre, sobre datos que nadie pudo editar." },
      { titulo: "Apertura de cuenta", foto: "/images/financial-caso-apertura.webp", texto: "Un cliente nuevo se identifica sin subir fotos ni formularios.", de: "Su credencial de identidad", a: "Tu banco", comparte: ["Nombre", "RUT", "Fecha de nacimiento"], reserva: ["Renta", "Empleador", "Datos de salud"], resultado: "Abres la cuenta con una identidad comprobada, no declarada." },
      { titulo: "Acceso sin contraseña", foto: "/images/financial-caso-acceso.webp", texto: "El cliente entra a la banca en línea con la app de Veris.", de: "La app de Veris", a: "Tu portal", comparte: ["Identificador único de tu portal"], reserva: ["RUT", "Correo", "Otros sitios que usa"], resultado: "No hay una clave que robar, reutilizar ni restablecer." },
      { titulo: "Acceso a oficinas", foto: "/images/financial-caso-acceso-fisico.webp", texto: "Tu equipo entra con la misma credencial con que se identifica.", de: "Tu banco", a: "Tu control de acceso", comparte: ["Identidad", "Cargo vigente"], reserva: ["RUT", "Renta"], resultado: "Cada entrada queda registrada, y un acceso revocado deja de abrir." },
    ],
  },
  beneficios: {
    titulo: ["Menos papeles.", "Más certeza en cada decisión."],
    foto: { src: "/images/industria-financiero.webp", alt: "Ejecutiva frente a su computador con tres credenciales verificadas: identidad, ingresos y empleo" },
    destacado: REGALIA,
    items: [
      { icono: "check", titulo: "Lo alterado no pasa", texto: "Cambiar un solo dato rompe la firma, y la verificación lo muestra." },
      { icono: "dato", titulo: "Evidencia para auditoría", texto: "Fecha, campos consultados y permiso del cliente en cada verificación." },
      { icono: "edificio", titulo: "En tu propia infraestructura", texto: "Hay una instancia privada para bancos que necesitan alojar todo ellos mismos." },
    ],
  },
  cierre: { titulo: ["Parte por un producto.", "Mide la diferencia."], texto: "Elige dónde pierdes más tiempo hoy y lo probamos contigo.", notas: PILOTO },
};

export const employer: Historia = {
  eyebrow: "Empleadores",
  titulo: ["Certifica una vez.", "Que tu equipo lo use siempre."],
  texto: "Tus colaboradores llevan su certificado laboral en el teléfono, y cualquiera puede comprobarlo sin llamar a RR.HH.",
  publico: ["Empresas con equipo de RR.HH.", "Holdings", "Servicios y outsourcing", "Plataformas de personas", "Mutualidades"],
  foto: { src: "/images/employer-hero-foto.webp", alt: "Colaborador sonriendo mientras mira su teléfono en la oficina" },
  escena: {
    emisor: "Tu empresa",
    documento: "Certificado laboral",
    campos: [["Contrato", "Indefinido", true], ["Antigüedad", "3 años", true], ["Renta", "", false], ["Cargo", "", false]],
    receptor: "Un banco",
    motivo: "ve solo lo que tu colaborador eligió",
  },
  problema: {
    titulo: ["RR.HH. responde todos los días", "lo que la empresa ya sabe."],
    items: [
      { mini: "llamadas", titulo: "Llamadas para confirmar datos", texto: "Bancos e inmobiliarias preguntan por cada persona, una por una." },
      { mini: "alterado", titulo: "Tu nombre en documentos falsos", texto: "Una liquidación editada lleva tu logo, y no te enteras." },
      { mini: "copias", titulo: "Copias que nadie controla", texto: "Cada liquidación entregada muestra más de lo necesario." },
    ],
  },
  flujo: {
    titulo: ["Conecta tu sistema de RR.HH.", "El resto ocurre solo."],
    pasos: [
      { icono: "firma", titulo: "Tu empresa firma", texto: "El certificado sale de tu sistema actual, por API." },
      { icono: "telefono", titulo: "Llega al teléfono", texto: "La persona lo recibe en la app de Veris." },
      { icono: "qr", titulo: "Lo presenta", texto: "Escanea el QR de quien se lo pide y elige qué mostrar." },
      { icono: "check", titulo: "Se comprueba solo", texto: "Nadie llama a tu empresa para confirmarlo." },
    ],
  },
  casos: {
    titulo: ["Un certificado.", "Muchos usos."],
    texto: "Cada trámite necesita algo distinto. Tu colaborador muestra solo eso.",
    items: [
      { titulo: "Pedir un crédito", texto: "El banco confirma renta y contrato sin escribirle a RR.HH.", de: "Tu empresa", a: "Un banco", comparte: ["Renta líquida", "Tipo de contrato", "Antigüedad"], reserva: ["Cargo", "Descuentos"], resultado: "Tu colaborador avanza el mismo día y tu equipo no interviene." },
      { titulo: "Arrendar una vivienda", texto: "Una liquidación completa muestra demasiado. Aquí no hace falta.", de: "Tu empresa", a: "Una corredora", comparte: ["Empleador", "Renta líquida"], reserva: ["Cargo", "Descuentos", "Previsión"], resultado: "La corredora confirma lo que necesita y nadie se queda con copias." },
      { titulo: "Cambiar de trabajo", texto: "La experiencia llega comprobada al siguiente empleador.", de: "Tu empresa", a: "Otro empleador", comparte: ["Cargo", "Fecha de inicio", "Fecha de término"], reserva: ["Renta", "Motivo de salida"], resultado: "La selección parte con datos ciertos, sin pedir referencias por teléfono." },
      { titulo: "Entrar a la oficina", texto: "La misma credencial abre puertas y sistemas.", de: "Tu empresa", a: "Tu control de acceso", comparte: ["Identidad", "Contrato vigente"], reserva: ["Renta", "Antigüedad"], resultado: "Cuando el contrato termina, la credencial se revoca y deja de servir." },
    ],
  },
  beneficios: {
    titulo: ["Lo que certificas", "empieza a trabajar para ti."],
    foto: { src: "/images/industria-empleadores.webp", alt: "Colaboradora mostrando su credencial laboral en el teléfono junto a un lector de acceso en la oficina" },
    destacado: REGALIA,
    items: [
      { icono: "persona", titulo: "RR.HH. recupera tiempo", texto: "Menos cartas que redactar y menos llamadas que atender." },
      { icono: "permiso", titulo: "Revocas al instante", texto: "Si alguien deja la empresa, su credencial deja de ser válida." },
      { icono: "enlace", titulo: "O responde sin emitir", texto: "Otra institución pide el dato, la persona aprueba y tu sistema entrega solo eso." },
    ],
  },
  cierre: { titulo: ["Empieza por el certificado", "que más te piden."], texto: "Lo conectamos a tu sistema de RR.HH. y lo pruebas con un grupo pequeño.", notas: PILOTO },
};

export const healthcare: Historia = {
  eyebrow: "Salud",
  titulo: ["La ficha clínica se conecta.", "El paciente da el permiso."],
  texto: "Intercambia datos clínicos con el estándar HL7 FHIR R4 y emite documentos que cualquier prestador puede comprobar.",
  publico: ["Clínicas y hospitales", "Centros médicos", "Laboratorios", "ISAPRES", "FONASA"],
  foto: { src: "/images/healthcare-hero-foto.webp", alt: "Paciente sonriendo mientras mira su teléfono en una clínica, con una doctora al fondo" },
  escena: {
    emisor: "Tu clínica",
    documento: "Permiso del paciente",
    campos: [["Alergias", "Autorizado", true], ["Vacunas", "Autorizado", true], ["Diagnósticos", "", false], ["Laboratorio", "", false]],
    receptor: "Otro prestador",
    motivo: "ve solo lo que el paciente autorizó",
  },
  problema: {
    titulo: ["Interoperar es una obligación.", "Hacerlo por tu cuenta es caro."],
    items: [
      { mini: "llamadas", titulo: "Cada prestador, un sistema", texto: "Sin un estándar común, hay que construir una integración para cada uno." },
      { mini: "repetir", titulo: "Exámenes que se repiten", texto: "Si los antecedentes no viajan, el paciente vuelve a empezar." },
      { mini: "copias", titulo: "Datos sensibles sin rastro", texto: "Un PDF reenviado no dice quién lo vio ni con qué permiso." },
    ],
  },
  flujo: {
    titulo: ["Tu sistema clínico sigue igual.", "Veris lo conecta."],
    pasos: [
      { icono: "enlace", titulo: "Conectamos tu sistema", texto: "Los datos se exponen en FHIR R4, sin migrarlos." },
      { icono: "edificio", titulo: "Otro prestador los pide", texto: "Indica qué tipo de datos necesita y para qué." },
      { icono: "permiso", titulo: "El paciente decide", texto: "Aprueba por tipo de dato y por un plazo, desde la app." },
      { icono: "dato", titulo: "Queda registro", texto: "Institución, fecha y datos consultados." },
    ],
  },
  casos: {
    titulo: ["Elige una atención.", "Mira qué dato viaja."],
    texto: "El paciente puede compartir sus vacunas y reservar sus diagnósticos. Decide por tipo de dato.",
    items: [
      { titulo: "Una consulta nueva", texto: "El médico conoce los antecedentes que importan antes de atender.", de: "Tu clínica", a: "Otro prestador", comparte: ["Alergias", "Diagnósticos", "Resumen clínico"], reserva: ["Recetas", "Vacunas"], resultado: "La atención parte informada, con un permiso que tiene fecha de término." },
      { titulo: "Retirar un medicamento", texto: "La farmacia comprueba que la receta es auténtica y sigue vigente.", de: "El médico que receta", a: "Una farmacia", comparte: ["Medicamento", "Dosis", "Médico"], reserva: ["Diagnóstico", "Otras recetas"], resultado: "Una receta alterada no pasa, y el diagnóstico sigue siendo privado." },
      { titulo: "Exámenes de laboratorio", texto: "Los resultados llegan desde el laboratorio, no en una foto.", de: "Un laboratorio", a: "Tu clínica", comparte: ["Informe", "Fecha", "Laboratorio"], reserva: ["Otros exámenes", "Diagnósticos"], resultado: "Evitas repetir estudios que el paciente ya se hizo." },
      { titulo: "Acreditar vacunas", texto: "El registro de vacunas viaja en el teléfono.", de: "Un vacunatorio", a: "Quien lo solicite", comparte: ["Vacuna", "Fecha", "Dosis"], reserva: ["Resto de la ficha"], resultado: "Se comprueba al momento, sin llamar al centro que vacunó." },
    ],
  },
  beneficios: {
    titulo: ["Avanzas en interoperabilidad.", "El paciente gana control."],
    foto: { src: "/images/industria-salud.webp", alt: "Médica frente a su computador con una receta y un examen firmados, conectados con un hospital y una farmacia" },
    destacado: {
      titulo: "Un avance concreto hacia la Ley 21.668.",
      texto: "Pide que las fichas clínicas interoperen. El reglamento del Ministerio de Salud fija las exigencias, y las revisamos con tu equipo legal.",
      href: "/docs",
      cta: "Ver la documentación",
    },
    items: [
      { icono: "permiso", titulo: "Panel de permisos", texto: "Ves qué pacientes te autorizaron, qué datos y hasta cuándo." },
      { icono: "persona", titulo: "Solicitudes al paciente", texto: "Pides acceso desde el panel y él responde en su app." },
      { icono: "firma", titulo: "Ingresos por emitir", texto: "Recibes el 25% cuando un tercero verifica una credencial tuya." },
    ],
  },
  cierre: { titulo: ["Empieza a interoperar", "con un piloto."], texto: "Elegimos un tipo de dato y lo probamos con datos ficticios antes de usar los reales.", notas: PILOTO },
};

export const education: Historia = {
  eyebrow: "Educación",
  titulo: ["El título que emites hoy", "se comprueba en segundos."],
  texto: "Tus egresados llevan su título en el teléfono, firmado por tu institución. Un empleador lo verifica sin llamar a tu secretaría.",
  publico: ["Universidades", "Institutos profesionales", "CFT", "Programas de postgrado", "Educación ejecutiva"],
  foto: { src: "/images/education-hero-foto.webp", alt: "Egresado con toga y birrete sonriendo mientras mira su teléfono frente a la universidad" },
  escena: {
    emisor: "Tu universidad",
    documento: "Título profesional",
    campos: [["Título", "Ing. Civil", true], ["Año", "2026", true], ["Notas", "", false], ["RUT", "", false]],
    receptor: "Una empresa",
    motivo: "confirma el título para contratar",
  },
  problema: {
    titulo: ["Formar toma años.", "Acreditarlo no debería tomar semanas."],
    items: [
      { mini: "llamadas", titulo: "Consultas a la secretaría", texto: "Cada empleador pregunta por su cuenta si el título es real." },
      { mini: "alterado", titulo: "Títulos falsos con tu nombre", texto: "El daño a la reputación recae en tu institución." },
      { mini: "espera", titulo: "Copias que demoran", texto: "El egresado pierde el papel y el trámite parte de cero." },
    ],
  },
  flujo: {
    titulo: ["Lo emites una vez.", "Tu egresado lo lleva siempre."],
    pasos: [
      { icono: "firma", titulo: "Tu institución firma", texto: "El título sale de tu sistema académico, por API." },
      { icono: "telefono", titulo: "Llega al egresado", texto: "Lo recibe en la app de Veris." },
      { icono: "qr", titulo: "Lo presenta", texto: "Escanea el QR de la empresa y elige qué mostrar." },
      { icono: "check", titulo: "Se comprueba", texto: "Quien lo recibe ve que lo firmaste tú." },
    ],
  },
  casos: {
    titulo: ["Más que el título.", "Todo lo que certificas."],
    texto: "Si una persona tiene que presentarlo ante alguien, puede ser una credencial.",
    items: [
      { titulo: "Postular a un trabajo", texto: "La empresa confirma el título durante la selección.", de: "Tu universidad", a: "Una empresa", comparte: ["Título", "Institución", "Año"], reserva: ["Notas", "RUT", "Malla"], resultado: "El título falso queda fuera y la secretaría no recibe otra llamada." },
      { titulo: "Certificado de alumno regular", texto: "El más pedido del año, sin fila ni correo.", de: "Tu universidad", a: "Quien otorga un beneficio", comparte: ["Matrícula vigente", "Carrera"], reserva: ["Notas", "Situación de pago"], resultado: "Cuando el estudiante deja la carrera, la credencial se puede revocar." },
      { titulo: "Seguir estudiando", texto: "Otra universidad comprueba estudios previos en la postulación.", de: "Tu universidad", a: "Un postgrado", comparte: ["Grado", "Promedio", "Año"], reserva: ["RUT", "Domicilio"], resultado: "La admisión avanza sin esperar copias certificadas." },
      { titulo: "Cursos y diplomados", texto: "La educación continua también se puede demostrar.", de: "Tu institución", a: "Un empleador", comparte: ["Curso", "Horas", "Fecha"], reserva: ["Evaluaciones", "Otros cursos"], resultado: "Cada curso suma a un historial profesional comprobable." },
    ],
  },
  beneficios: {
    titulo: ["Tu firma respalda", "cada título."],
    foto: { src: "/images/industria-educacion.webp", alt: "Diplomas digitales verificados en varias pantallas frente a una universidad, junto a un birrete" },
    destacado: REGALIA,
    items: [
      { icono: "check", titulo: "Reputación protegida", texto: "Un título alterado no pasa la verificación." },
      { icono: "persona", titulo: "Secretaría sin interrupciones", texto: "El empleador comprueba sin llamar ni escribir." },
      { icono: "enlace", titulo: "Un estándar internacional", texto: "Usa W3C Verifiable Credentials. No reemplaza una apostilla cuando se exige." },
    ],
  },
  cierre: { titulo: ["Elige un programa.", "Emitimos los primeros títulos."], texto: "Lo conectamos con tu sistema académico y lo pruebas con una generación.", notas: PILOTO },
};

export const insurance: Historia = {
  eyebrow: "Aseguradoras",
  titulo: ["Asegura a la persona real,", "no a la del formulario."],
  texto: "Recibe identidad, ingresos y empleo firmados por quien los emitió, antes de calcular la prima.",
  publico: ["Vida y salud", "Seguros generales", "Seguros colectivos", "Corredores", "Insurtech"],
  foto: { src: "/images/insurance-hero-foto.webp", alt: "Mujer sonriendo mientras mira su teléfono en el sofá de su casa" },
  escena: {
    emisor: "Su empleador",
    documento: "Certificado laboral",
    campos: [["Renta", "$ 1.450.000", true], ["Contrato", "Indefinido", true], ["Empleador", "", false], ["Cargo", "", false]],
    receptor: "Tu aseguradora",
    motivo: "cotiza un seguro de vida",
  },
  problema: {
    titulo: ["La prima se calcula", "con lo que el cliente declara."],
    items: [
      { mini: "alterado", titulo: "Datos que no calzan", texto: "Un ingreso inflado cambia el riesgo, y se descubre tarde." },
      { mini: "espera", titulo: "Pólizas que esperan papeles", texto: "Mientras validas, el cliente cotiza en otra parte." },
      { mini: "llamadas", titulo: "Siniestros difíciles de comprobar", texto: "Confirmar quién reclama toma llamadas y correos." },
    ],
  },
  flujo: {
    titulo: ["De la cotización a la póliza,", "sin perseguir documentos."],
    pasos: [
      { icono: "qr", titulo: "Tu pantalla muestra un QR", texto: "Lo genera el Verifier, en línea, en la oficina o con el corredor." },
      { icono: "telefono", titulo: "El cliente lo escanea", texto: "Con la app de Veris, y elige qué comparte para esa cotización." },
      { icono: "firma", titulo: "Veris comprueba", texto: "Quién firmó cada dato y que siga vigente." },
      { icono: "check", titulo: "Calculas la prima", texto: "Con tus reglas, sobre información verificada." },
    ],
  },
  casos: {
    titulo: ["De la contratación", "al siniestro."],
    texto: "En cada etapa recibes lo justo para decidir, y tu cliente ve qué entregó.",
    items: [
      { titulo: "Seguro de vida", texto: "Ingresos y situación laboral confirmados al contratar.", de: "Su empleador", a: "Tu aseguradora", comparte: ["Renta", "Tipo de contrato"], reserva: ["Empleador", "Cargo"], resultado: "Fijas la cobertura sobre datos firmados, no declarados." },
      { titulo: "Seguro colectivo", texto: "Cada trabajador acredita su vínculo con la empresa.", de: "La empresa contratante", a: "Tu aseguradora", comparte: ["Contrato vigente", "Fecha de inicio"], reserva: ["Renta", "Cargo"], resultado: "Incorporas a las personas sin planillas que revisar una por una." },
      { titulo: "Reclamar un siniestro", texto: "Quien reclama demuestra que es el titular.", de: "Su credencial de identidad", a: "Tu aseguradora", comparte: ["Nombre", "RUT"], reserva: ["Renta", "Datos de salud"], resultado: "La suplantación se corta antes de abrir el caso." },
      { titulo: "Acreditar cobertura", texto: "Tu aseguradora también emite: la póliza va en el teléfono.", de: "Tu aseguradora", a: "Una clínica", comparte: ["Cobertura vigente", "Plan"], reserva: ["Prima", "Beneficiarios"], resultado: "El prestador confirma la cobertura sin llamarte." },
    ],
  },
  beneficios: {
    titulo: ["Riesgo mejor medido.", "Clientes que no se van."],
    foto: { src: "/images/industria-seguros.webp", alt: "Ejecutiva de seguros con pólizas y certificados digitales verificados y un escudo de protección" },
    destacado: REGALIA,
    items: [
      { icono: "check", titulo: "Lo alterado no pasa", texto: "Cambiar un dato rompe la firma del emisor." },
      { icono: "dato", titulo: "Evidencia por póliza", texto: "Qué se consultó, cuándo y con qué permiso." },
      { icono: "enlace", titulo: "Datos al día", texto: "Pide una actualización con permiso cuando la situación cambie." },
    ],
  },
  cierre: { titulo: ["Elige un ramo.", "Probemos la contratación."], texto: "Definimos qué datos necesitas y los conectamos a tu cotizador.", notas: PILOTO },
};

export const realstate: Historia = {
  eyebrow: "Inmobiliarias",
  titulo: ["De la postulación", "a las llaves, sin carpetas."],
  texto: "Confirma renta, empleo e identidad de un postulante en segundos, sin pedirle liquidaciones ni llamar a su empleador.",
  publico: ["Corredoras de propiedades", "Inmobiliarias y constructoras", "Portales de arriendo", "Administradoras de activos"],
  foto: { src: "/images/realstate-hero-foto.webp", alt: "Arrendatario sonriendo mientras muestra las llaves de su nuevo departamento" },
  escena: {
    emisor: "Su empleador",
    documento: "Certificado laboral",
    campos: [["Renta", "$ 1.450.000", true], ["Contrato", "Indefinido", true], ["Cargo", "", false], ["Descuentos", "", false]],
    receptor: "Tu corredora",
    motivo: "evalúa un arriendo",
  },
  problema: {
    titulo: ["Una buena propiedad.", "Una carpeta en la que hay que creer."],
    items: [
      { mini: "alterado", titulo: "Liquidaciones que pueden ser falsas", texto: "El riesgo lo asumes tú, y también el propietario." },
      { mini: "copias", titulo: "Carpetas y más carpetas", texto: "Tu equipo revisa papeles en vez de cerrar negocios." },
      { mini: "espera", titulo: "El mejor postulante no espera", texto: "Acepta la primera oferta que le responda." },
    ],
  },
  flujo: {
    titulo: ["Tú pones la regla.", "El postulante la demuestra."],
    pasos: [
      { icono: "dato", titulo: "Defines el criterio", texto: "Por ejemplo, renta mínima y contrato vigente." },
      { icono: "qr", titulo: "Tu pantalla muestra un QR", texto: "Lo genera el Verifier, en tu portal, la oficina o la visita." },
      { icono: "telefono", titulo: "El postulante lo escanea", texto: "Con la app de Veris, y elige qué mostrar." },
      { icono: "check", titulo: "Avanzas con quien cumple", texto: "El resultado llega verificado a tu equipo." },
    ],
  },
  casos: {
    titulo: ["Cada operación", "pide datos distintos."],
    texto: "El postulante entrega lo necesario, sin dejar copias de su vida laboral.",
    items: [
      { titulo: "Arriendo residencial", texto: "Renta y contrato confirmados antes de la visita.", de: "Su empleador", a: "Tu corredora", comparte: ["Renta líquida", "Contrato vigente"], reserva: ["Cargo", "Descuentos", "Previsión"], resultado: "Muestras la propiedad a quien puede tomarla." },
      { titulo: "Reserva de un proyecto", texto: "Precalificas en la sala de ventas, sin pedir documentos.", de: "Su empleador", a: "Tu inmobiliaria", comparte: ["Renta líquida", "Antigüedad"], reserva: ["Empleador", "Cargo"], resultado: "Reservas con quien tiene opciones reales de financiar." },
      { titulo: "Firma del contrato", texto: "Quien firma demuestra que es quien dice ser.", de: "Su credencial de identidad", a: "Tu corredora", comparte: ["Nombre", "RUT"], reserva: ["Renta", "Domicilio anterior"], resultado: "El propietario sabe a quién le entrega las llaves." },
      { titulo: "Sin credencial emitida", texto: "¿Su empleador aún no emite? Pide el dato con permiso.", de: "Su empleador", a: "Tu corredora", comparte: ["Empleador", "Sueldo líquido"], reserva: ["Cargo"], resultado: "La persona firma el permiso y el dato llega cifrado para ti." },
    ],
  },
  beneficios: {
    titulo: ["Decides antes.", "Y con menos riesgo."],
    foto: { src: "/images/caso-inmobiliarias.webp", alt: "Una carpeta de papeles pasa a un teléfono con empleo e ingresos verificados, junto a las llaves de una casa" },
    destacado: {
      titulo: "¿Cuánto cuesta una carpeta?",
      texto: "Calcula con tus datos el tiempo y el dinero que hoy se va en revisar documentos.",
      href: "/#valor",
      cta: "Usar la calculadora",
    },
    items: [
      { icono: "check", titulo: "Propietarios tranquilos", texto: "La solvencia viene firmada por el empleador, no por el postulante." },
      { icono: "persona", titulo: "Postular es más simple", texto: "Escanear un QR reemplaza la carpeta, y eso atrae a los buenos perfiles." },
      { icono: "dato", titulo: "Un proceso objetivo", texto: "Queda registro de qué pediste y cuándo." },
    ],
  },
  cierre: { titulo: ["Empieza con tus arriendos.", "Mide cuánto demoras."], texto: "Definimos juntos el criterio y lo probamos en propiedades reales.", notas: PILOTO },
};

export const government: Historia = {
  eyebrow: "Sector público",
  titulo: ["El Estado ya tiene el dato.", "No es necesario pedirlo."],
  texto: "Entrega acreditaciones digitales que la persona lleva en el teléfono y presenta en cualquier institución que use Veris.",
  publico: ["Ministerios y servicios", "Municipios", "Gobiernos regionales", "Salud pública", "Programas sociales"],
  foto: { src: "/images/government-hero-foto.webp", alt: "Vecino sonriendo mientras mira su teléfono en una municipalidad" },
  escena: {
    emisor: "Tu institución",
    documento: "Acreditación de beneficiario",
    campos: [["Programa", "Vigente", true], ["Comuna", "Valparaíso", true], ["Ingresos", "", false], ["Grupo familiar", "", false]],
    receptor: "Un municipio",
    motivo: "resuelve un beneficio local",
  },
  problema: {
    titulo: ["La misma persona, el mismo papel,", "otra ventanilla."],
    items: [
      { mini: "repetir", titulo: "Demostrar lo mismo muchas veces", texto: "Cada institución vuelve a pedir lo que otra ya sabe." },
      { mini: "espera", titulo: "Días para acreditar algo", texto: "Turno, documentos y una resolución que hay que esperar." },
      { mini: "alterado", titulo: "Beneficios mal asignados", texto: "Un certificado alterado le quita el cupo a quien lo necesita." },
    ],
  },
  flujo: {
    titulo: ["Se emite una vez.", "Sirve en muchas partes."],
    pasos: [
      { icono: "edificio", titulo: "La institución emite", texto: "Firma la acreditación desde su propio sistema." },
      { icono: "telefono", titulo: "La persona la lleva", texto: "Queda en su teléfono, no en Veris." },
      { icono: "qr", titulo: "La presenta", texto: "Escanea el QR del servicio que se la pide." },
      { icono: "check", titulo: "Se comprueba al momento", texto: "Que es auténtica, vigente y de su titular." },
    ],
  },
  casos: {
    titulo: ["Menos filas.", "Más trámites resueltos."],
    texto: "El trámite recibe el dato que exige, y el resto sigue siendo de la persona.",
    items: [
      { titulo: "Postular a un beneficio", texto: "La persona demuestra que cumple, sin adjuntar documentos.", de: "Un servicio público", a: "Tu programa", comparte: ["Tramo", "Vigencia"], reserva: ["Ingresos exactos", "Domicilio"], resultado: "El cupo llega a quien cumple las condiciones." },
      { titulo: "Trámite municipal", texto: "El vecino acredita su residencia desde el teléfono.", de: "Tu municipio", a: "Una oficina municipal", comparte: ["Comuna", "Vigencia"], reserva: ["Dirección exacta", "Grupo familiar"], resultado: "El permiso avanza sin otra visita a la oficina." },
      { titulo: "Atención en salud", texto: "El paciente llega con su condición de beneficiario acreditada.", de: "Su institución de salud", a: "Un hospital", comparte: ["Previsión", "Vigencia"], reserva: ["Diagnósticos", "Ingresos"], resultado: "La admisión confirma la cobertura sin una credencial física." },
      { titulo: "Acceso de funcionarios", texto: "La acreditación reemplaza a la tarjeta de acceso.", de: "Tu institución", a: "Tu control de acceso", comparte: ["Identidad", "Cargo vigente"], reserva: ["RUT", "Renta"], resultado: "Al cambiar de función, se revoca y deja de abrir puertas." },
    ],
  },
  beneficios: {
    titulo: ["Un Estado más simple.", "Una persona con control."],
    foto: { src: "/images/industria-gobierno.webp", alt: "Teléfono con una acreditación digital verificada, conectado con un edificio público y un tótem de autoatención" },
    destacado: {
      titulo: "Los datos, en infraestructura del Estado.",
      texto: "Hay una instancia privada para instituciones que necesitan alojar todo en sus propios sistemas.",
    },
    items: [
      { icono: "check", titulo: "Menos fraude documental", texto: "Una acreditación alterada no pasa la verificación." },
      { icono: "persona", titulo: "Atención para quien la necesita", texto: "Lo que se comprueba en el teléfono no ocupa una ventanilla." },
      { icono: "permiso", titulo: "Vigencia real", texto: "Si la condición cambia, la institución revoca la acreditación." },
    ],
  },
  cierre: { titulo: ["Elige un trámite.", "Lo llevamos al teléfono."], texto: "Un piloto acotado, con un solo tipo de acreditación.", notas: PILOTO },
};

export const issuers: Historia = {
  eyebrow: "Emisores",
  titulo: ["Tu documento, firmado.", "Nadie lo altera sin que se note."],
  texto: "Convierte tus certificados en credenciales que cualquiera puede comprobar, o responde un dato puntual con el permiso de la persona.",
  publico: ["Empleadores", "Universidades", "Clínicas y laboratorios", "Servicios públicos", "Aseguradoras", "Cajas y mutuales"],
  escena: {
    emisor: "Tu institución",
    documento: "Liquidación de sueldo",
    campos: [["Renta líquida", "$ 1.450.000", true], ["Empleador", "Empresa S.A.", true], ["Descuentos", "", false], ["Cargo", "", false]],
    receptor: "Quien verifica",
    motivo: "comprueba que la firmaste tú",
  },
  problema: {
    titulo: ["Entregas un documento", "y pierdes el control."],
    items: [
      { mini: "alterado", titulo: "Se falsifica con tu nombre", texto: "Tu logo respalda un dato que nunca certificaste." },
      { mini: "llamadas", titulo: "Te piden confirmarlo", texto: "Tu equipo atiende llamadas, correos y portales de validación." },
      { mini: "gratis", titulo: "Tu información vale, y no recibes nada", texto: "Otros deciden con tus certificados. Tú asumes el costo de emitirlos." },
    ],
  },
  flujo: {
    titulo: ["Dos formas de responder.", "La persona aprueba en ambas."],
    caminos: {
      items: [
        {
          nombre: "Con credencial",
          titulo: "La persona lleva el documento.",
          texto: "Lo firmas una vez y ella lo presenta donde lo necesite.",
          pasos: [
            { icono: "edificio", titulo: "Tu sistema envía los datos", texto: "Por API o webhook, como parte de tu proceso." },
            { icono: "firma", titulo: "Se firman con tu clave", texto: "Cada campo queda protegido ante cambios." },
            { icono: "telefono", titulo: "La persona lo guarda en la app", texto: "Y elige qué campos mostrar cada vez." },
            { icono: "check", titulo: "Otra institución lo comprueba", texto: "Sin llamarte ni entrar a un portal." },
          ],
          conviene: "para lo que se presenta muchas veces: títulos, certificados, liquidaciones.",
          href: "/docs/emisores",
        },
        {
          nombre: "Con permiso",
          titulo: "Tu sistema entrega el dato.",
          texto: "No emites nada antes: respondes cuando otra institución lo pide.",
          pasos: [
            { icono: "enlace", titulo: "Otra institución pide un dato", texto: "Dice para qué lo quiere y por cuántos días." },
            { icono: "persona", titulo: "La persona lo aprueba en la app", texto: "Campo por campo, con su firma." },
            { icono: "permiso", titulo: "Tu conector comprueba el permiso", texto: "Corre en tu red y entrega solo lo aprobado." },
            { icono: "check", titulo: "El dato llega firmado y cifrado", texto: "Veris lo transporta, pero no puede leerlo." },
          ],
          conviene: "para lo que cambia y hay que saber al día: contrato, sueldo, matrícula vigente.",
          href: "/docs/datos-con-permiso",
        },
      ],
      nota: "En los dos recibes el 25% de lo que paga quien consulta. Datos con permiso está disponible para pilotos, con datos laborales, académicos, de seguros e inmobiliarios. Los de salud usan su propio canal, con el estándar HL7 FHIR.",
    },
  },
  casos: {
    titulo: ["¿Qué emites hoy?", "Puede ser una credencial."],
    texto: "Empieza por el documento que más te piden confirmar.",
    items: [
      { titulo: "Liquidaciones de sueldo", texto: "El documento que más se pide, y uno de los que más se altera.", de: "Tu empresa", a: "Un banco", comparte: ["Renta líquida", "Empleador", "Período"], reserva: ["Descuentos", "Cargo"], resultado: "El banco confía en la cifra sin escribirle a tu equipo." },
      { titulo: "Certificados laborales", texto: "Cargo, contrato y antigüedad que se comprueban solos.", de: "Tu empresa", a: "Una corredora", comparte: ["Contrato vigente", "Antigüedad"], reserva: ["Renta", "Cargo"], resultado: "Una carta menos que redactar para cada arriendo." },
      { titulo: "Títulos y cursos", texto: "Lo que una persona estudió, firmado por quien la formó.", de: "Tu universidad", a: "Un empleador", comparte: ["Título", "Año"], reserva: ["Notas", "RUT"], resultado: "Los títulos falsos quedan fuera desde la postulación." },
      { titulo: "Cotizaciones y renta", texto: "Historial previsional y declaraciones, sin copias sueltas.", de: "Tu institución", a: "Una financiera", comparte: ["Período", "Monto cotizado"], reserva: ["Domicilio", "Otros períodos"], resultado: "La persona acredita ingresos sin volver a tu sitio cada vez." },
    ],
  },
  beneficios: {
    titulo: ["Emites gratis.", "Y recibes por cada uso."],
    foto: { src: "/images/ecosistema-emite-v2.webp", alt: "Credencial digital con foto, firma y sello frente al edificio de una institución" },
    destacado: { ...REGALIA, titulo: "El 25% de cada verificación es tuyo." },
    items: [
      { icono: "dato", titulo: "Un panel para todo", texto: "Emisiones, verificaciones e ingresos en el Control Center." },
      { icono: "permiso", titulo: "Sigues al mando", texto: "Suspende o revoca una credencial cuando cambie la situación." },
      { icono: "edificio", titulo: "Tu clave no sale de tu red", texto: "Al responder con permiso, tu conector firma y cifra antes de entregar." },
    ],
  },
  cierre: { titulo: ["Empieza con 500 credenciales,", "sin costo de implementación."], texto: "Un piloto de 30 días en el entorno de pruebas, con nuestro equipo a tu lado.", notas: ["Entorno de pruebas", "Documentación abierta", "Soporte técnico"] },
};

export const verifiers: Historia = {
  eyebrow: "Verificadores",
  titulo: ["Decide en segundos.", "Con datos que puedes comprobar."],
  texto: "La persona te lo presenta desde su teléfono, o se lo pides a quien lo tiene, con su permiso. Siempre firmado, sin PDF ni llamadas.",
  publico: ["Bancos y fintech", "Corredoras de propiedades", "Áreas de selección", "Aseguradoras", "Prestadores de salud", "Servicios públicos"],
  escena: {
    emisor: "Empresa Ejemplo S.A.",
    documento: "Certificado de renta",
    campos: [["Renta", "$ 1.450.000", true], ["Empleador", "Empresa Ejemplo", true], ["Cargo", "", false], ["RUT", "", false]],
    receptor: "Tu sistema",
    motivo: "recibe los datos que pediste",
  },
  problema: {
    titulo: ["Un PDF no puede probar", "que es verdadero."],
    items: [
      { mini: "alterado", titulo: "Se ve bien, y puede ser falso", texto: "El ojo no distingue un número editado." },
      { mini: "llamadas", titulo: "Confirmar toma tiempo", texto: "Llamas al emisor o entras a un portal distinto cada vez." },
      { mini: "copias", titulo: "Guardas datos que no usas", texto: "Cada carpeta es información personal que debes proteger." },
    ],
  },
  flujo: {
    titulo: ["Dos formas de obtener el dato.", "La persona aprueba en ambas."],
    caminos: {
      items: [
        {
          nombre: "Con credencial",
          titulo: "La persona te lo presenta.",
          texto: "Lo lleva en su teléfono, firmado por quien lo emitió.",
          pasos: [
            { icono: "qr", titulo: "Tu pantalla muestra un QR", texto: "Lo genera el Verifier. Es de un solo uso y vence en 5 minutos." },
            { icono: "telefono", titulo: "La persona lo escanea", texto: "Con la app de Veris. Ve qué pides y elige los campos." },
            { icono: "firma", titulo: "Veris comprueba", texto: "Firma, vigencia, revocación e identidad del emisor." },
            { icono: "check", titulo: "Recibes el resultado", texto: "Los datos aprobados, listos para tus reglas." },
          ],
          conviene: "cuando la persona hace el trámite y ya tiene su credencial.",
          href: "/docs/verificacion",
        },
        {
          nombre: "Con permiso",
          titulo: "Se lo pides a quien lo tiene.",
          texto: "La persona no necesita haber recibido una credencial antes.",
          pasos: [
            { icono: "enlace", titulo: "Pides el permiso", texto: "Qué datos, para qué y por cuántos días." },
            { icono: "persona", titulo: "La persona lo aprueba en la app", texto: "Elige los campos y firma. Tiene 72 horas para responder." },
            { icono: "edificio", titulo: "La institución responde", texto: "Entrega solo lo aprobado, firmado y cifrado para ti." },
            { icono: "dato", titulo: "Recibes el dato de hoy", texto: "Y puedes volver a consultar mientras el permiso esté vigente." },
          ],
          conviene: "cuando no hay una credencial emitida, o necesitas el dato al día.",
          href: "/docs/datos-con-permiso",
        },
      ],
      nota: "Datos con permiso está disponible para pilotos, con datos laborales, académicos, de seguros e inmobiliarios. Los de salud usan su propio canal, con el estándar HL7 FHIR.",
    },
  },
  casos: {
    titulo: ["Lo que necesitas,", "y nada más."],
    texto: "Pedir menos datos también te ayuda a prepararte para la Ley 21.719 de protección de datos personales.",
    items: [
      { titulo: "Evaluar un crédito", texto: "Renta y empleo confirmados en el origen.", de: "Un empleador", a: "Tu financiera", comparte: ["Renta líquida", "Tipo de contrato"], reserva: ["Cargo", "Descuentos"], resultado: "El riesgo se calcula sobre cifras que nadie editó." },
      { titulo: "Contratar", texto: "Títulos y experiencia, comprobados antes de la entrevista.", de: "Una universidad", a: "Tu empresa", comparte: ["Título", "Institución", "Año"], reserva: ["Notas", "RUT"], resultado: "Tu equipo dedica el tiempo a conocer personas, no a revisar papeles." },
      { titulo: "Arrendar una propiedad", texto: "El postulante demuestra su renta desde el teléfono.", de: "Un empleador", a: "Tu corredora", comparte: ["Renta líquida", "Contrato vigente"], reserva: ["Empleador", "Cargo"], resultado: "Respondes el mismo día y no guardas liquidaciones." },
      { titulo: "Entrar sin contraseña", texto: "Tu portal acepta la app de Veris como inicio de sesión.", de: "La app de Veris", a: "Tu portal", comparte: ["Identificador único de tu portal"], reserva: ["RUT", "Correo"], resultado: "Usa OpenID Connect, el estándar que muchos sistemas ya soportan." },
    ],
  },
  beneficios: {
    titulo: ["Menos revisión.", "Más certeza."],
    foto: { src: "/images/ecosistema-verifica.webp", alt: "Profesional comprobando en su computador una credencial enviada por una persona" },
    destacado: {
      titulo: "Lo que no pides, no lo tienes que cuidar.",
      texto: "Recibes solo los campos aprobados, en vez de carpetas completas con información personal.",
    },
    items: [
      { icono: "check", titulo: "Lo alterado no pasa", texto: "Si alguien cambia un dato, la firma deja de coincidir." },
      { icono: "dato", titulo: "Reglas sin código", texto: "Define mínimos, máximos y emisores admitidos desde el panel." },
      { icono: "permiso", titulo: "Permiso demostrable", texto: "Queda registro de qué pediste, quién aprobó y cuándo." },
    ],
  },
  cierre: { titulo: ["Conecta tu evaluación.", "Compárala con la de hoy."], texto: "Un piloto de 30 días en el entorno de pruebas, con credenciales ficticias.", notas: PILOTO },
};

export const users: Historia = {
  eyebrow: "Personas",
  titulo: ["Tus documentos, contigo.", "Tú decides quién los ve."],
  texto: "Lleva tu certificado laboral, tu título o tu receta en el teléfono, y muestra solo el dato que te piden.",
  accion: "Quiero probarla",
  publico: ["Pedir un crédito", "Arrendar", "Postular a un trabajo", "Retirar una receta", "Acreditar un título", "Hacer un trámite"],
  escena: {
    emisor: "Tu empleador",
    documento: "Certificado laboral",
    campos: [["Empleador", "Empresa S.A.", true], ["Contrato", "Indefinido", true], ["Renta", "", false], ["RUT", "", false]],
    receptor: "Una corredora",
    motivo: "ve solo lo que tú elegiste",
  },
  problema: {
    titulo: ["Para demostrar una cosa,", "terminas mostrando todo."],
    items: [
      { mini: "copias", titulo: "Tus datos quedan en todas partes", texto: "Cada foto o PDF que envías se guarda en algún lugar." },
      { mini: "repetir", titulo: "El mismo papel, otra vez", texto: "Cada trámite parte de cero y te pide lo mismo." },
      { mini: "espera", titulo: "Días esperando", texto: "Alguien tiene que revisar si tu documento es real." },
    ],
  },
  flujo: {
    titulo: ["Cuatro pasos,", "y todos los controlas tú."],
    pasos: [
      { icono: "telefono", titulo: "Instalas la app", texto: "Gratis. Muy pronto para iPhone y Android." },
      { icono: "persona", titulo: "Acercas tu cédula", texto: "El teléfono lee el chip y comprueba que eres tú." },
      { icono: "firma", titulo: "Guardas credenciales", texto: "Las que emitan las instituciones que usan Veris." },
      { icono: "qr", titulo: "Muestras lo justo", texto: "Escaneas el QR de quien te pide, eliges y apruebas." },
    ],
  },
  beneficios: {
    titulo: ["Tu información", "vuelve a ser tuya."],
    foto: { src: "/images/ecosistema-comparte.webp", alt: "Mujer mostrando en su teléfono una credencial con algunos datos visibles y otros bloqueados" },
    destacado: {
      titulo: "No pagas por usarla.",
      texto: "Pagan las empresas que verifican. Sin publicidad y sin vender tus datos.",
      href: "/privacidad",
      cta: "Cómo cuidamos tus datos",
    },
    items: [
      { icono: "permiso", titulo: "Protegida con tu huella o rostro", texto: "Nadie abre tu app de Veris sin ti." },
      { icono: "dato", titulo: "Sabes quién consultó", texto: "Revisas cada uso y retiras un permiso cuando quieras." },
      { icono: "enlace", titulo: "Te piden, y tú respondes", texto: "Si una institución necesita un dato de otra, la solicitud llega a tu app." },
    ],
  },
  cierre: { titulo: ["Muy pronto,", "en tu teléfono."], texto: "Preparamos la llegada a App Store y Google Play. Si quieres probarla antes, escríbenos.", notas: ["Gratis", "Sin publicidad", "Sin vender tus datos"] },
};
