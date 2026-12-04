import { LEGAL_OWNER } from "./legal";

/**
 * Private client agreement (/acuerdo). The page is unlisted: it is not linked from the site,
 * not in the sitemap and carries noindex. Bump TERMS_VERSION and regenerate the PDF in
 * public/documentos whenever the wording below changes, so every acceptance points to the
 * exact text the client read.
 */
export const TERMS_VERSION = "1.2";
export const TERMS_DATE = "4 de diciembre de 2026";
export const TERMS_PDF = "/documentos/condiciones-generales-v1-2.pdf";
export const ACUERDO_PATH = "/acuerdo";
/** Public page with the withdrawal function (Directive (EU) 2023/2673, art. 11a). */
export const DESISTIR_PATH = "/desistir";
/** Withdrawal period for consumers, in calendar days from acceptance. */
export const WITHDRAWAL_DAYS = 14;
/** Public domain used in the links the client receives by email. */
export const ACUERDO_SITE = "https://lucasdominguezstudio.es";

export type TermsItem = { lead?: string; text: string };
export type TermsBlock = string | TermsItem[];
export type TermsSection = { id: string; title: string; short: string; body: TermsBlock[] };

export const TERMS: TermsSection[] = [
  {
    id: "quien",
    title: "Quién soy y para qué sirven",
    short: "Quién trabaja contigo y para qué sirve este documento.",
    body: [
      `Soy ${LEGAL_OWNER.name}, diseñador de imagen de marca, y trabajo como ${LEGAL_OWNER.brand} desde ${LEGAL_OWNER.location}. NIE ${LEGAL_OWNER.taxId}. Contacto: ${LEGAL_OWNER.email} · ${LEGAL_OWNER.phone}.`,
      "Estas condiciones explican cómo trabajamos juntos: cómo se contrata, cómo se paga, qué recibes y qué pasa si algo cambia. Se aplican a todos mis servicios junto con el presupuesto que hayas aceptado.",
      [
        {
          lead: "Proyecto.",
          text: "Un trabajo con principio y fin: una marca, una web o un conjunto de piezas.",
        },
        {
          lead: "Servicio mensual.",
          text: "Un trabajo que se repite cada mes, como la gestión de redes. El presupuesto indica qué incluye cada mes.",
        },
      ],
      "Donde un apartado distingue entre los dos, se aplica lo que corresponde a tu encargo.",
    ],
  },
  {
    id: "contratar",
    title: "Cómo se contrata",
    short: "Aceptas aquí con la referencia de tu presupuesto. Lo firmado manda.",
    body: [
      [
        {
          lead: "Presupuesto.",
          text: "Te envío un presupuesto con lo que incluye, el precio, la forma de pago y el plazo. Tiene una referencia que indicas al aceptar.",
        },
        {
          lead: "Aceptación.",
          text: "El encargo queda contratado cuando aceptas estas condiciones en esta página indicando esa referencia, o cuando firmas el presupuesto o el contrato.",
        },
        {
          lead: "Orden.",
          text: "Si algo del presupuesto o de un acuerdo firmado no coincide con estas condiciones, manda lo firmado para ese encargo.",
        },
        {
          lead: "Condiciones especiales.",
          text: "Descuentos, formas de pago distintas o cualquier excepción solo valen si constan por escrito.",
        },
      ],
    ],
  },
  {
    id: "pagos",
    title: "Precio y pagos",
    short: "Mensual: por adelantado, del 1 al 5, sin permanencia. Proyecto: 50 % y 50 %.",
    body: [
      [
        {
          lead: "Precio.",
          text: "El que figura en el presupuesto aceptado. Es el precio final: no se suma nada que no esté escrito ahí.",
        },
        {
          lead: "Servicio mensual.",
          text: "Se paga por adelantado, del 1 al 5 de cada mes. No tiene permanencia.",
        },
        {
          lead: "Proyecto.",
          text: "Se paga en dos partes, 50 % al empezar y 50 % a la entrega, salvo que el presupuesto diga otra cosa. El trabajo empieza al recibir el primer pago.",
        },
        {
          lead: "Forma de pago.",
          text: "La que indique el presupuesto: efectivo o transferencia bancaria. Todo pago en efectivo se entrega con recibo firmado.",
        },
        {
          lead: "Retrasos.",
          text: "Con más de 7 días de retraso puedo pausar el trabajo hasta que se regularice. Con más de 30 días puedo terminar el encargo y reclamar lo pendiente.",
        },
        {
          lead: "Trabajo extra.",
          text: "Lo que no esté en el presupuesto se presupuesta por escrito antes de hacerlo.",
        },
      ],
    ],
  },
  {
    id: "plazos",
    title: "Plazos",
    short: "Las fechas avanzan al ritmo de tus respuestas.",
    body: [
      [
        {
          lead: "Servicio mensual.",
          text: "Antes de cada mes te presento el calendario de publicaciones y lo apruebas en el plazo que indique el presupuesto. Las fechas de grabación se acuerdan con antelación.",
        },
        {
          lead: "Proyecto.",
          text: "El plazo es el del presupuesto y empieza con el primer pago.",
        },
      ],
      "En los dos casos, las fechas dependen de que me lleguen a tiempo el material, los accesos y tus aprobaciones: si una respuesta se retrasa, la fecha se mueve el mismo tiempo.",
    ],
  },
  {
    id: "cambios",
    title: "Cambios y aprobaciones",
    short: "Las rondas de cambios son las del presupuesto.",
    body: [
      "Cada pieza incluye las rondas de cambios que indique el presupuesto; si no dice nada, son dos. Los cambios adicionales, o los que modifiquen algo ya aprobado, se presupuestan aparte. Una pieza queda aprobada cuando me lo dices por escrito (correo o WhatsApp) o cuando se publica.",
    ],
  },
  {
    id: "material",
    title: "Tu material",
    short: "Tú aportas el material y tienes permiso para usarlo.",
    body: [
      [
        {
          text: "Me facilitas las fotos, vídeos, textos, logos y datos que necesite el trabajo, y garantizas que tienes derecho a usarlos.",
        },
        {
          text: "Si en ese material aparecen otras personas, garantizas que tienes su autorización de imagen.",
        },
        {
          text: "Eres responsable de lo que dicen tus mensajes, sobre todo de cualquier afirmación sobre salud, tratamientos o resultados. Puedo negarme a preparar contenido que considere engañoso o contrario a la ley.",
        },
      ],
    ],
  },
  {
    id: "entrega",
    title: "Entrega y propiedad intelectual",
    short: "Lo que pagas es tuyo: el proyecto al pagarlo entero, el mensual mes a mes.",
    body: [
      [
        {
          lead: "Qué recibes.",
          text: "Lo indicado en el presupuesto. En un servicio mensual, las piezas publicadas cada mes. En un proyecto, por ejemplo, presentación final, manual de marca y archivos finales, por enlace de descarga.",
        },
        {
          lead: "Cuándo.",
          text: "Ves los diseños durante el trabajo para aprobarlos. En un servicio mensual, el contenido de cada mes es tuyo cuando ese mes está pagado. En un proyecto, los archivos finales se entregan cuando está pagado del todo.",
        },
        {
          lead: "Tus derechos.",
          text: "Una vez pagado, te cedo en exclusiva los derechos de explotación de los diseños finales aprobados (reproducción, distribución, comunicación pública y transformación), en cualquier soporte y formato, para todo el mundo y por el máximo plazo que permite la ley.",
        },
        {
          lead: "Lo que no se cede.",
          text: "Las propuestas y bocetos no elegidos, y mis métodos, plantillas internas y herramientas. Conservo la autoría del trabajo, como marca la ley.",
        },
        {
          lead: "Recursos de terceros.",
          text: "Tipografías, imágenes de bancos y otros recursos se usan según su licencia. Si alguno es de pago, te aviso antes y lo pagas tú.",
        },
        {
          lead: "Portfolio.",
          text: "Solo muestro tu proyecto en mi web o redes si me das permiso por escrito.",
        },
        {
          lead: "Copias.",
          text: "Guardo una copia de tus archivos 12 meses después de entregarlos para poder reenviártelos. Te recomiendo guardar la tuya.",
        },
      ],
    ],
  },
  {
    id: "accesos",
    title: "Cuentas, accesos y colaboradores",
    short: "Tus cuentas siguen siendo tuyas. Accesos con roles, sin compartir contraseñas.",
    body: [
      "Tus cuentas de redes, tu web y tus plataformas son tuyas. Si necesito acceso, mejor con roles (por ejemplo, Meta Business Suite) que con contraseñas compartidas. Al terminar, retiras los accesos y dejo de usarlos.",
      "Si contratas publicar y contestar en redes, puedo trabajar con una community manager a la que coordino y de cuyo trabajo respondo. Cuando eso supone tratar datos de tus clientes, firmamos el encargo de tratamiento que exige el RGPD.",
    ],
  },
  {
    id: "confidencialidad",
    title: "Confidencialidad",
    short: "Lo que sepamos del negocio del otro queda entre los dos.",
    body: [
      "Los dos guardamos en secreto la información no pública que conozcamos por este trabajo (precios, clientes, estrategia y datos del negocio) durante el encargo y dos años después.",
    ],
  },
  {
    id: "baja",
    title: "Duración, baja y cancelación",
    short: "El mensual se da de baja avisando 15 días antes del siguiente pago.",
    body: [
      [
        {
          lead: "Servicio mensual.",
          text: "No tiene permanencia. Cualquiera de los dos puede darlo de baja avisando por escrito 15 días antes del siguiente pago. El mes ya pagado se completa. Las piezas no usadas en un mes no pasan al siguiente ni se devuelven.",
        },
        {
          lead: "Proyecto.",
          text: "Si cancelas una vez empezado, el primer pago no se devuelve y se paga el trabajo hecho hasta ese día. Si cancelo yo sin causa, te devuelvo lo cobrado por la parte no hecha.",
        },
      ],
    ],
  },
  {
    id: "responsabilidad",
    title: "Resultados y responsabilidad",
    short: "Trabajo profesional y transparente; no se prometen ventas ni seguidores.",
    body: [
      "Me comprometo a hacer un trabajo profesional y a mantenerte informado. No puedo garantizar resultados comerciales, como un número de clientes, ventas o seguidores. Mi responsabilidad por un encargo se limita a lo cobrado por él en los tres meses anteriores al hecho que la cause, salvo dolo o culpa grave.",
      "Ninguno de los dos responde de retrasos por causas fuera de su control, como enfermedad o caídas de plataformas. Avisamos en cuanto lo sepamos y reprogramamos.",
    ],
  },
  {
    id: "consumidores",
    title: "Si contratas como particular",
    short: "Tienes 14 días para desistir sin dar motivos.",
    body: [
      "Trabajo con negocios, profesionales y particulares. Si contratas como particular (consumidor), además de lo anterior se aplica lo siguiente, y prevalece sobre cualquier otro apartado de estas condiciones:",
      [
        {
          lead: "Derecho a desistir.",
          text: "Tienes 14 días naturales desde que aceptas para desistir del contrato, sin dar motivos y sin ningún coste.",
        },
        {
          lead: "Cómo.",
          text: "Con el botón «Desistir del contrato» de lucasdominguezstudio.es/desistir, escribiéndome al correo, o con el formulario modelo que te envío junto con tu copia. Basta con que me lo comuniques antes de que acaben los 14 días. Te confirmo la recepción por correo.",
        },
        {
          lead: "Devolución.",
          text: "Te devuelvo todo lo que hayas pagado en un máximo de 14 días desde que me avisas, por el mismo medio de pago y sin coste para ti.",
        },
        {
          lead: "Cuándo empiezo.",
          text: "No empiezo el trabajo hasta que pasen los 14 días, salvo que me pidas expresamente empezar antes al aceptar. Si lo pides y después desistes, pagas solo la parte del trabajo hecha hasta ese momento. Si el trabajo se termina del todo dentro de esos 14 días, ya no podrás desistir.",
        },
        {
          lead: "Precio.",
          text: "El precio del presupuesto es el precio final: no se suma nada más.",
        },
      ],
    ],
  },
  {
    id: "ley",
    title: "Comunicaciones, cambios y ley aplicable",
    short: "Ley española y juzgados de Málaga.",
    body: [
      "Nos comunicamos por correo o WhatsApp, de lunes a viernes. Si actualizo estas condiciones, la nueva versión solo se aplica a encargos que se acepten después; la que aceptaste sigue valiendo para tu encargo.",
      "Se rigen por la ley española. Ante cualquier desacuerdo intentaremos primero llegar a un acuerdo; si no, los juzgados de Málaga, salvo que contrates como consumidor, en cuyo caso serán los de tu domicilio.",
    ],
  },
];

/** Short privacy notice shown next to the form (full text lives at /privacidad). */
export const ACUERDO_PRIVACY: TermsItem[] = [
  {
    lead: "Responsable.",
    text: `${LEGAL_OWNER.name} (${LEGAL_OWNER.brand}), ${LEGAL_OWNER.email}.`,
  },
  {
    lead: "Para qué.",
    text: "Registrar que aceptas estas condiciones, enviarte una copia a tu correo y gestionar el encargo.",
  },
  {
    lead: "Base legal.",
    text: "La ejecución del contrato y las obligaciones legales que correspondan. Las novedades del estudio, solo si marcas la casilla opcional.",
  },
  {
    lead: "Quién interviene.",
    text: "Resend envía los correos desde mi web, Cloudflare la aloja y Google (Gmail) es mi correo. No vendo ni cedo tus datos.",
  },
  {
    lead: "Justificante.",
    text: "Al firmar se guardan la fecha y la hora, la versión de las condiciones, tu dirección IP y tu navegador.",
  },
  {
    lead: "Cuánto tiempo.",
    text: "Mientras dure el encargo y después lo que exija la ley (en general, hasta 6 años).",
  },
  {
    lead: "Tus derechos.",
    text: `Acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${LEGAL_OWNER.email}. Puedes reclamar ante la AEPD (aepd.es).`,
  },
];

/** Model withdrawal form (Anexo B, Real Decreto Legislativo 1/2007), filled with the studio's data. */
export const MODEL_FORM = [
  "Modelo de formulario de desistimiento",
  "(solo debe cumplimentar y enviar el presente formulario si desea desistir del contrato)",
  "",
  `A la atención de ${LEGAL_OWNER.name} (${LEGAL_OWNER.brand}), ${LEGAL_OWNER.location}, ${LEGAL_OWNER.email}:`,
  "",
  "Por la presente le comunico que desisto de mi contrato de prestación del siguiente servicio:",
  "Referencia del presupuesto: ____________________",
  "Aceptado el: ____________________",
  "Nombre del consumidor: ____________________",
  "Domicilio del consumidor: ____________________",
  "Firma del consumidor (solo si el formulario se presenta en papel): ____________________",
  "Fecha: ____________________",
];

/** Last day to withdraw, as a long Spanish date (Europe/Madrid). */
export function withdrawalDeadline(from = new Date()) {
  const end = new Date(from.getTime() + WITHDRAWAL_DAYS * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "Europe/Madrid" }).format(
    end,
  );
}

export function madridTimestamp(date = new Date()) {
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "long",
    timeStyle: "medium",
    timeZone: "Europe/Madrid",
  }).format(date);
}
