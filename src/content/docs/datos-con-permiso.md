# Pedir y entregar datos con permiso

Esta guía describe cómo una institución le pide a otra los datos de una persona, con el permiso firmado de esa persona. Sirve cuando no hay una credencial emitida, o cuando se necesita el dato de hoy y no el del día en que se emitió un documento.

**API v1 · preproducción, disponible para pilotos.** La estructura puede ajustarse con las primeras instituciones en producción.

La propiedad que importa: **nada sale sin la firma de la persona, y Veris no puede leer lo que transporta.** Quien entrega comprueba esa firma por su cuenta, sin tener que creerle a Veris.

---

## Cuándo usar cada camino

| | Credencial | Datos con permiso |
|---|---|---|
| **Quién presenta el dato** | La persona, desde la app de Veris | La institución que lo tiene |
| **Qué se necesita antes** | Que alguien haya emitido la credencial | Que la institución tenga el dato |
| **De cuándo es el dato** | Del día en que se emitió | Del momento de la consulta |
| **Cuántas veces se usa** | En cada presentación | Las que hagan falta mientras el permiso esté vigente |

En los dos casos la persona necesita la app de Veris (la *wallet*): ahí recibe la solicitud, la aprueba y la puede retirar.

---

## Flujo

```
Quien pide             Veris               Persona            Quien entrega
    │                    │                    │                     │
    │ 1. pide permiso ──►│ ── notificación ──►│                     │
    │                    │                    │ 2. elige campos     │
    │                    │◄── aprobación ──── │    y firma          │
    │                    │      firmada       │                     │
    │ 3. consulta ──────►│ ── orden + aprobación firmada ──────────►│
    │                    │                    │      4. comprueba   │
    │                    │                    │         la firma    │
    │◄── 5. dato firmado y cifrado para quien pide ─────────────────│
```

El paso 5 pasa por Veris, que registra que hubo una entrega —quién, qué datos y cuándo— pero no su contenido.

---

## El conector

Cada institución instala `veris-connector` en su propia red. Firma, cifra y valida ahí mismo, y sirve para pedir datos, para entregarlos o para las dos cosas.

- **Requisitos:** Docker, o Node.js 22.18 o superior.
- **Para entregar:** una dirección https a la que Veris pueda llegar, y una API interna con los datos.
- **Para pedir:** solo salida https hacia Veris. No hay que abrir nada hacia adentro.

La clave privada de la institución se crea en su conector y no sale de ahí.

---

## Pedir un permiso

Tu sistema habla solo con tu conector, en su puerto interno.

### `POST /consents`

**Autenticación:** `X-API-Key: <clave interna de tu conector>`

```json
{
  "id": "0b9c2f4e-5d1a-4c7e-9a53-2f1d8e6b7c90",
  "provider": "acme",
  "subjectIdentifier": { "country": "CL", "type": "RUN", "value": "12345678-5" },
  "scopes": ["lab:antiguedad"],
  "requiredFields": [{ "scope": "lab:antiguedad", "fields": ["startDate"] }],
  "purposeCode": "arriendo",
  "durationDays": 30
}
```

```json
{ "id": "0b9c2f4e-5d1a-4c7e-9a53-2f1d8e6b7c90", "status": "pending" }
```

- La respuesta es siempre `pending`, use o no Veris esa persona. Así nadie puede averiguar quién tiene una cuenta.
- La persona tiene 72 horas para responder.
- `requiredFields` indica qué campos necesitas. La persona puede negarlos igual.

Para saber la respuesta, consulta `GET /consents/:id` o configura un aviso a tu sistema. Los estados son `pending`, `active`, `rejected`, `revoked` y `expired`.

---

## Traer los datos

### `POST /query`

```json
{
  "consentId": "0b9c2f4e-5d1a-4c7e-9a53-2f1d8e6b7c90",
  "provider": "acme",
  "subjectIdentifier": { "country": "CL", "type": "RUN", "value": "12345678-5" }
}
```

```json
{
  "found": true,
  "data": { "lab:antiguedad": { "employer": "Acme SpA", "startDate": "2019-03-01" } },
  "missing": [],
  "provider": { "code": "acme", "name": "Acme SpA" },
  "issuedAt": "2026-12-15T14:20:00.000Z",
  "subjectConfirmed": true,
  "evidence": "eyJ…"
}
```

`evidence` es lo que firmó la otra institución y sirve de respaldo. Contiene los datos en claro: guárdalo con el mismo cuidado que los datos. La firma prueba quién entregó el dato, no que el dato sea cierto.

---

## Entregar datos

Tu conector llama a tu API interna con la persona, los campos aprobados y la aprobación firmada:

```json
{
  "subjectIdentifier": { "country": "CL", "type": "RUN", "value": "12345678-5" },
  "scopes": [{ "code": "lab:antiguedad", "fields": ["employer", "startDate"] }],
  "approval": "eyJhbGciOiJFZERTQSIs…"
}
```

Antes de llamar, el conector comprueba que la aprobación sea de ese permiso, esté vigente y cubra lo que se pide. Si tu API responde campos de más, los quita: solo sale lo que la persona aprobó.

---

## Qué datos se pueden pedir

| Industria | Datos |
|---|---|
| **Laboral** | Antigüedad, tipo de contrato, sueldo líquido |
| **Educación** | Títulos obtenidos, matrícula vigente, concentración de notas |
| **Seguros** | Seguro vigente, historial de siniestros |
| **Inmobiliario** | Propiedades a nombre de la persona, hipotecas y prohibiciones |

Cada dato tiene un plazo máximo y finalidades permitidas. Por ejemplo, el sueldo líquido se puede pedir para evaluar un crédito o un arriendo, por 90 días como máximo.

Los datos de salud usan un canal aparte, con el estándar HL7 FHIR. El cifrado de extremo a extremo que describe esta guía todavía no se aplica a ese canal.

---

## Qué ve la persona

En la app de Veris, la persona ve qué instituciones tienen permiso, sobre qué datos, para qué y hasta cuándo. También ve cada consulta, con su fecha y los campos consultados.

Puede retirar un permiso cuando quiera. Desde ese momento, la institución deja de recibir datos. **Lo que ya recibió se queda en sus sistemas**, y su tratamiento es responsabilidad de esa institución.
