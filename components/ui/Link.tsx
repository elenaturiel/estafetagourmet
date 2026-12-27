"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";
import { useLocale } from "@/lib/i18n/client";
import { localePath } from "@/lib/i18n/config";

/**
 * Como next/link, pero las direcciones internas llevan el prefijo del idioma actual.
 *
 * La página se precarga al pasar el ratón, tocar o enfocar el enlace, no en cuanto
 * aparece en pantalla: con cientos de productos, precargarlos todos multiplicaba
 * las peticiones a Vercel.
 */
export function Link({ href, prefetch, onMouseEnter, onTouchStart, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const locale = useLocale();
  const [active, setActive] = useState(false);
  return (
    <NextLink
      href={typeof href === "string" ? localePath(locale, href) : href}
      prefetch={prefetch ?? (active ? null : false)}
      onMouseEnter={(e) => {
        setActive(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setActive(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setActive(true);
        onFocus?.(e);
      }}
      {...props}
    />
  );
}
