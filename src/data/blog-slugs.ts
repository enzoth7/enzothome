/* Direcciones de las notas del blog. El id es la dirección en español (/blog/<id>);
   en inglés cada nota tiene la suya (/en/blog/<en>). Lo usan routes.ts (y por eso proxy.ts) y las páginas. */
export const BLOG_SLUGS = [
  { id: "donde-usar-ia-en-mi-negocio", en: "where-to-use-ai-in-your-business" },
  { id: "que-el-negocio-no-dependa-de-mi", en: "business-that-runs-without-you" },
  { id: "de-planillas-a-un-sistema", en: "from-spreadsheets-to-a-system" },
  { id: "necesito-pagina-web", en: "do-i-need-a-website" },
  { id: "dejar-de-apagar-incendios", en: "stop-putting-out-fires" },
] as const;

export type BlogId = (typeof BLOG_SLUGS)[number]["id"];
