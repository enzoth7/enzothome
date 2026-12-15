import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Casos reales: sistemas, tableros y webs para empresas | Enzo Thome",
  description: "Casos de MateArte, Pearl Connexions, ANCAP, un aserradero y una flota de taxis: qué problema había, qué se construyó y cómo quedó funcionando.",
  shareTitle: "Casos reales | Enzo Thome",
  shareDescription: "Qué problema había, qué se construyó y cómo quedó funcionando.",
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
