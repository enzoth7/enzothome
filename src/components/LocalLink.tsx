"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import { localizeHref } from "@/src/lib/routes";

/* Igual que next/link, pero el href se escribe con la ruta interna ("/projects/matearte")
   y sale con la dirección pública del idioma de la página ("/casos/matearte" o "/en/projects/matearte"). */
export default function LocalLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { language } = useLanguage();
  return <Link href={typeof href === "string" ? localizeHref(language, href) : href} {...props} />;
}
