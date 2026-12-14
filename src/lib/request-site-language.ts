import { cookies, headers } from "next/headers";
import { languageForRequest, type SiteLanguage } from "./site-language";

export async function requestSiteLanguage(): Promise<SiteLanguage> {
  const [requestHeaders, requestCookies] = await Promise.all([headers(), cookies()]);
  const savedLanguage = requestCookies.get("language")?.value;
  return savedLanguage === "es" || savedLanguage === "en" ? savedLanguage
    : languageForRequest(requestHeaders.get("x-vercel-ip-country"), requestHeaders.get("accept-language"));
}
