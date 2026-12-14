// Guarda de dónde llegó la persona (primer contacto) para adjuntarlo a la consulta del formulario.
// Se conserva 30 días en el navegador del visitante; no sale de ahí salvo que envíe el formulario.

export type Attribution = {
  source: string;
  medium: string;
  campaign: string;
  referrer: string;
  landing: string;
  firstSeen: string;
};

const STORAGE_KEY = "et_attribution";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const clean = (value: string | null | undefined, max = 120) =>
  (value ?? "").replace(/[^\p{L}\p{N}\s._\-/:]/gu, "").trim().slice(0, max);

function guessSource(referrerHost: string) {
  if (!referrerHost) return "directo";
  if (/instagram\.com$/.test(referrerHost)) return "instagram";
  if (/facebook\.com$/.test(referrerHost)) return "facebook";
  if (/linkedin\.com$|lnkd\.in$/.test(referrerHost)) return "linkedin";
  if (/google\./.test(referrerHost)) return "google";
  if (/chatgpt\.com$|openai\.com$/.test(referrerHost)) return "chatgpt";
  if (/fiverr\.com$/.test(referrerHost)) return "fiverr";
  return referrerHost;
}

function read(): Attribution | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Attribution;
    if (!parsed.firstSeen || Date.now() - Date.parse(parsed.firstSeen) > MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const utmSource = clean(params.get("utm_source"));
  const existing = read();
  // Un link con UTM pisa al registro anterior; una visita sin UTM no borra el origen ya guardado.
  if (existing && !utmSource) return;

  let referrerHost = "";
  try {
    referrerHost = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
  } catch {
    referrerHost = "";
  }
  if (referrerHost === window.location.hostname.replace(/^www\./, "")) referrerHost = "";

  const next: Attribution = {
    source: utmSource || guessSource(referrerHost),
    medium: clean(params.get("utm_medium")),
    campaign: clean(params.get("utm_campaign")),
    referrer: clean(referrerHost),
    landing: clean(window.location.pathname, 200),
    firstSeen: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Sin almacenamiento (modo privado): el formulario se envía igual, sin origen.
  }
}

export function getAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  return read();
}
