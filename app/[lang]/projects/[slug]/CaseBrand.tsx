import Image from "next/image";
import "./case-brand.css";

/* Logo y nombre del cliente arriba del título, igual en todos los casos. */
export const CASE_LOGOS: Partial<Record<string, string>> = {
  matearte: "/home/logo-matearte.webp",
  "crm-agentes-leads": "/home/logo-matearte.webp",
  "pearl-connexions": "/home/logo-pearl.webp",
  "taxi-control": "/home/logo-taxi.webp",
  aserradero: "/home/logo-aserradero.webp",
  ancap: "/home/logo-ancap.webp",
};

export default function CaseBrand({ slug, client }: { slug: string; client: string }) {
  const logo = CASE_LOGOS[slug];
  if (!logo) return null;
  return (
    <div className="case-brand">
      <Image src={logo} width={76} height={76} alt="" priority />
      <div className="case-brand-name">{client}</div>
    </div>
  );
}
