import { both, langOf, pageMetadata, type LangParams } from "@/src/lib/seo";

export async function generateMetadata({ params }: LangParams) {
  return pageMetadata({
    lang: await langOf(params),
    path: "/projects",
    title: both("Casos reales: sistemas, tableros y webs para empresas | Enzo Thome", "Real cases: systems, dashboards and websites for businesses | Enzo Thome"),
    description: both(
      "Casos de MateArte, Pearl Connexions, ANCAP, un aserradero y una flota de taxis: qué problema había, qué se construyó y cómo quedó funcionando.",
      "Cases from MateArte, Pearl Connexions, ANCAP, a sawmill and a taxi fleet: what the problem was, what was built and how it works today."),
    shareTitle: both("Casos reales | Enzo Thome", "Real cases | Enzo Thome"),
    shareDescription: both("Qué problema había, qué se construyó y cómo quedó funcionando.", "What the problem was, what was built and how it works today."),
  });
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
