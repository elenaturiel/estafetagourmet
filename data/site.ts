/**
 * Datos generales de la tienda.
 *
 * Todo lo que aparece entre corchetes es un MARCADOR: un dato que todavía
 * no conocemos. Se muestra tal cual en la web para que se vea que falta.
 * Consulta TODO.md para la lista completa.
 */

/** Dominio de la web publicada. */
const PUBLIC_SITE_URL = "https://www.estafetagourmet.com";

/**
 * Dirección pública de la web: la de NEXT_PUBLIC_SITE_URL si está definida y,
 * si no, el dominio de la web (en `next dev`, http://localhost:3000). Es la que
 * llevan las etiquetas canonical y og:url, el sitemap y los datos para Google.
 */
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || (process.env.NODE_ENV === "development" ? "" : PUBLIC_SITE_URL);
export const SITE_URL = (rawSiteUrl || "http://localhost:3000").replace(/\/+$/, "");
export const HAS_PUBLIC_DOMAIN = Boolean(rawSiteUrl);

export const site = {
  name: "Estafeta Gourmet",
  tagline: "Alimentación gourmet · Navarra",
  description:
    "Tienda de productos gourmet de Navarra en la calle Estafeta de Pamplona: vinos, quesos, embutidos y verduras de pequeños productores, con envío a toda la península.",
  foundedYear: 2026,

  /** Texto que se muestra en el pie como dirección web. */
  domainLabel: HAS_PUBLIC_DOMAIN ? new URL(SITE_URL).host : "[dirección web]",

  address: {
    street: "Calle Estafeta, 70",
    postalCode: "31001",
    city: "Pamplona / Iruña",
    cityShort: "Pamplona",
    region: "Navarra",
    country: "ES",
  },

  /** Horario tal y como se muestra: «De martes a sábado · 10:00–14:00 y 17:00–20:00». */
  hours: {
    label: "10:00–14:00 y 17:00–20:00",
    /** Días de apertura, si se quieren indicar (vacío = no se muestra). */
    daysLabel: "De martes a sábado",
    /**
     * Horario para los datos estructurados (schema.org, lo que lee Google).
     */
    structured: [
      { days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "14:00" },
      { days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "17:00", closes: "20:00" },
    ] as { days: string[]; opens: string; closes: string }[],
  },

  phone: {
    display: "624 64 27 42",
    href: "tel:+34624642742",
    international: "+34 624 64 27 42",
  },

  /**
   * Venta online desde esta web. En false no hay botones de «Añadir» ni cesta
   * (se compra en la tienda online, ver data/tienda-online.ts).
   */
  onlineSales: false,

  /** WhatsApp (mismo número que el teléfono). El mensaje se rellena solo al abrir el chat. */
  whatsappHref: "https://wa.me/34624642742",
  whatsappMessage: "Hola, os escribo desde la web de Estafeta Gourmet.",

  email: "info@estafetagourmet.com",

  instagram: {
    handle: "@estafetagourmet",
    href: "https://www.instagram.com/estafetagourmet/",
  },

  /** Ficha del negocio en Google Maps. */
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Calle+Estafeta+70+31001+Pamplona",
  /** Abre Google Maps con la ruta hasta la tienda ("Cómo llegar"). */
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Calle+Estafeta+70+31001+Pamplona",
  /** Mapa interactivo incrustado (Google Maps, sin clave de API). */
  mapEmbedSrc:
    "https://www.google.com/maps?q=Calle+Estafeta+70,+31001+Pamplona&hl=es&z=17&output=embed",

  shipping: {
    leadTime: "24–48 h",
    freeShippingFrom: "100",
    /**
     * Mismo importe como número (euros) para la barra de progreso de la cesta
     * ("Te faltan X € para el envío gratis") y el cálculo del envío.
     */
    freeShippingThreshold: 100 as number | null,
    /** Precio del envío (IVA incluido) para pedidos de hasta `maxWeightKg`. */
    cost: 6.95,
    /** Por encima de este peso el precio del envío es a consultar. */
    maxWeightKg: 5,
    /** Destinos a los que no se envía. */
    noDelivery: "Canarias ni Baleares",
  },

  googleRating: {
    rating: "[valoración]",
    count: "[nº]",
  },

  /** Regalo por suscribirse a la newsletter, en cada idioma. */
  newsletterIncentive: {
    es: "un 5 % de descuento en tu primera compra",
    en: "5% off your first order",
    fr: "5 % de réduction sur votre première commande",
  },
} as const;

/** Un valor es marcador si sigue entre corchetes. */
export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || /^\[.*\]$/.test(value.trim());
}
