"use client";
// ponytail: stands in for next-intl's Link/usePathname — prefixes the current /en|/tr segment.
import NextLink from "next/link";
import { useParams, usePathname as useNextPathname } from "next/navigation";
import type { ComponentProps } from "react";

export function Link({ href, locale, ...props }: Omit<ComponentProps<typeof NextLink>, "href" | "locale"> & { href: string; locale?: string }) {
  const params = useParams<{ locale: string }>();
  const l = locale ?? params.locale ?? "en";
  return <NextLink href={`/${l}${href === "/" ? "" : href.startsWith("/#") ? href.slice(1) : href}`} {...props} />;
}

/** Path without the locale prefix, e.g. /projects. */
export function usePathname() {
  return useNextPathname().replace(/^\/(en|tr)(?=\/|$)/, "") || "/";
}

export function useLocale() {
  return useParams<{ locale: string }>().locale ?? "en";
}
