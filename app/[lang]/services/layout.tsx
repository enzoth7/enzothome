import { both, langOf, pageMetadata, type LangParams } from "@/src/lib/seo";

export async function generateMetadata({ params }: LangParams) {
  return pageMetadata({
    lang: await langOf(params),
    path: "/services",
    title: both("Servicios para que tu negocio venda más y te lleve menos horas | Enzo Thome", "Services to help your business sell more and take less of your time | Enzo Thome"),
    description: both(
      "Clientes atendidos al momento, más consultas desde tu web, números claros, entregas a tiempo y un equipo que avanza sin depender de vos.",
      "Customers answered right away, more enquiries from your website, clear numbers, on-time deliveries and a team that moves forward without depending on you."),
  });
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
