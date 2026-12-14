import type { Metadata } from "next";
import { SITE_URL } from "@/src/constants/seo";

const title = "Servicios para que tu negocio venda más y te lleve menos horas | Enzo Thome";
const description = "Clientes atendidos al momento, más consultas desde tu web, números claros, entregas a tiempo y un equipo que avanza sin depender de vos.";
const url = SITE_URL + "/services";

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Enzo Thome", locale: "es_UY", type: "website", images: ["/projects/casos/servicios-trabajo.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/projects/casos/servicios-trabajo.webp"] },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
