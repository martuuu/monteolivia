import type { L } from './site'

/**
 * Preguntas frecuentes (sección nueva pedida por el cliente). `answer: null` = falta el dato del cliente: la pregunta
 * NO se publica (ni en la página ni en el JSON-LD) hasta completarla. Nada inventado en producción.
 * Fuentes: publicaciones de Airbnb del cliente (normas de la casa, 11/2026) y sitio anterior.
 * Preguntas abiertas para el cliente: .docs/pending.md.
 */
export type Faq = { id: string; question: L; answer: L | null }

export const faq: Faq[] = [
  {
    id: 'checkin',
    question: {
      es: '¿A qué hora es el check-in y el check-out?',
      en: 'What are the check-in and check-out times?',
    },
    answer: {
      es: 'El check-in es de 14 a 20 h y el check-out, hasta las 10 h. Si llegás fuera de ese horario, avisanos antes: tiene un recargo de U$S 20.',
      en: 'Check-in is from 2 p.m. to 8 p.m., and check-out is by 10 a.m. If you will be arriving outside those hours, please let us know in advance: a US$20 surcharge applies.',
    },
  },
  {
    id: 'parking',
    question: { es: '¿Tienen estacionamiento?', en: 'Is there parking?' },
    answer: {
      es: 'Sí, sin cargo. Hay que pedirlo al hacer la consulta y está sujeto a disponibilidad.',
      en: 'Yes, free of charge. Please request it when you contact us; it is subject to availability.',
    },
  },
  {
    id: 'luggage',
    question: { es: '¿Puedo dejar el equipaje?', en: 'Can I leave my luggage?' },
    // PENDIENTE (cliente): ¿también antes del check-in? Si es así, sumarlo acá y en services.ts.
    answer: {
      es: 'Sí. Cada departamento tiene un locker con llave en planta baja para esquís y valijas, que también podés usar para dejar el equipaje después del check-out.',
      en: 'Yes. Each apartment has its own locker with a key on the ground floor for skis and luggage, which you can also use to store your bags after check-out.',
    },
  },
  {
    id: 'cleaning',
    question: { es: '¿Cada cuánto se limpia el departamento?', en: 'How often is the apartment cleaned?' },
    answer: {
      es: 'Cada 3 días, con cambio de ropa blanca y toallas. Si necesitás limpieza más seguido, consultanos: tiene un costo adicional.',
      en: 'Every 3 days, with fresh linens and towels. If you would like more frequent cleaning, just ask: an additional fee applies.',
    },
  },
  {
    id: 'pets',
    question: { es: '¿Se admiten mascotas?', en: 'Are pets allowed?' },
    answer: { es: 'No, no se admiten mascotas.', en: 'No, pets are not allowed.' },
  },
  {
    id: 'rules',
    question: { es: '¿Qué normas tiene el edificio?', en: 'What are the house rules?' },
    answer: {
      es: 'No se permite fumar ni vapear, ni hacer fiestas o recibir visitas. Hay horario de silencio de 23 a 8 h. Al llegar pedimos el documento de todos los huéspedes.',
      en: 'Smoking and vaping are not allowed, nor are parties or visitors. Quiet hours are from 11 p.m. to 8 a.m. On arrival, we ask for the ID of every guest.',
    },
  },
  {
    id: 'pesos',
    question: { es: '¿Puedo pagar en pesos?', en: 'Can I pay in Argentine pesos?' },
    // PENDIENTE (cliente): qué cotización del Banco Nación y de qué día (seña, pago, check-in).
    answer: {
      es: 'Sí, si sos residente en Argentina: los valores se cobran en pesos según la cotización del día del Banco Nación.',
      en: 'Yes, if you are a resident of Argentina: rates are charged in pesos at that day’s Banco Nación exchange rate.',
    },
  },
  // ---- Sin dato confirmado: no se publican hasta que el cliente responda ----
  {
    id: 'payment',
    question: { es: '¿Qué medios de pago aceptan?', en: 'Which payment methods do you accept?' },
    answer: null,
  },
  { id: 'deposit', question: { es: '¿Hay que dejar una seña?', en: 'Is a deposit required?' }, answer: null },
  {
    id: 'cancellation',
    question: { es: '¿Cuál es la política de cancelación?', en: 'What is the cancellation policy?' },
    answer: null,
  },
  {
    id: 'minstay',
    question: { es: '¿Hay una estadía mínima?', en: 'Is there a minimum stay?' },
    answer: null,
  },
]

/** Solo las preguntas con respuesta confirmada. */
export const publishedFaq = faq.filter((f): f is Faq & { answer: L } => f.answer !== null)

export const petsAllowed = false
