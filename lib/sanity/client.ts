import "server-only";
import { createImageUrlBuilder } from "@sanity/image-url";
import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

// Sin CDN: la caché de Next (abajo) ya evita consultas repetidas y así una entrada nueva no tarda en verse.
const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
  : null;

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

/**
 * Consulta a Sanity con caché de Next: los datos se guardan y se refrescan
 * cada 12 horas, o al momento al publicar desde /admin o si Sanity avisa por
 * el webhook (app/api/revalidate).
 *
 * No bajar a minutos: cada regeneración gasta ~0,7 s de CPU en Vercel y el
 * plan gratuito solo incluye 4 horas al mes.
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}, tag = "post"): Promise<T | null> {
  if (!client) return null;
  return client.fetch<T>(query, params, { next: { revalidate: 43200, tags: [tag] } });
}

export function sanityImageUrl(source: unknown, width = 1600): string | undefined {
  if (!builder || !source) return undefined;
  // Una foto sin archivo (solo con la descripción rellena) no tiene dirección: se ignora en vez de romper el blog.
  const asset = (source as { asset?: unknown }).asset;
  if (!asset) return undefined;
  try {
    return builder.image(source as Parameters<typeof builder.image>[0]).width(width).auto("format").url();
  } catch {
    return undefined;
  }
}
