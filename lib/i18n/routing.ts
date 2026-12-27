/**
 * Idiomas en las direcciones, como reglas de next.config.ts.
 *
 * El español no lleva prefijo en la URL (se sirve desde /es por dentro); /en y
 * /fr se sirven tal cual. /es/... redirige a la versión sin prefijo.
 *
 * Antes lo hacía proxy.ts, que en Vercel ejecuta una función (y gasta CPU) en
 * cada visita y en cada precarga. Estas reglas las resuelve la red de Vercel.
 */

/** Todo menos /es, /en, /fr, la API, el panel, los archivos internos y los archivos con extensión. */
const PAGE = "/:path((?!(?:es|en|fr)(?:/|$)|api|admin|_next|_vercel|.*\\..*).+)";

/** Idiomas del navegador anteriores al que buscamos: cualquiera que no sea es, en ni fr. */
const OTHER = "(?:\\s*(?:[^eEfF,\\s][^,]*|[eE][^sSnN,][^,]*|[fF][^rR,][^,]*|[eEfF])?,)*\\s*";
const PREFERS = { en: `${OTHER}[eE][nN].*`, fr: `${OTHER}[fF][rR].*` };

export function localeRedirects() {
  return [
    { source: "/es", destination: "/", permanent: true },
    { source: "/es/:path*", destination: "/:path*", permanent: true },
    ...(["en", "fr"] as const).flatMap((l) => {
      // Idioma ya elegido, o primera visita con el navegador en ese idioma.
      const chosen = { has: [{ type: "cookie" as const, key: "NEXT_LOCALE", value: l }] };
      const detected = {
        has: [{ type: "header" as const, key: "accept-language", value: PREFERS[l] }],
        missing: [{ type: "cookie" as const, key: "NEXT_LOCALE" }],
      };
      return [chosen, detected].flatMap((when) => [
        { source: "/", destination: `/${l}`, permanent: false, ...when },
        { source: PAGE, destination: `/${l}/:path`, permanent: false, ...when },
      ]);
    }),
  ];
}

export function localeRewrites() {
  return [
    { source: "/", destination: "/es" },
    { source: PAGE, destination: "/es/:path" },
  ];
}
