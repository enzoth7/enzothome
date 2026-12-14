"use client";

import { FormEvent, useEffect, useState } from "react";
import { trackEvent } from "@/src/lib/analytics";
import { getAttribution } from "@/src/lib/attribution";

type FormState = "idle" | "sending" | "success" | "error";
type FieldName = "name" | "company" | "email" | "challenge";

const EMAIL = "enzothome1@gmail.com";
const INITIAL_VALUES = { name: "", company: "", email: "", challenge: "", website: "" };

const COPY = {
  es: {
    title: "Hablemos de tu ", script: "negocio",
    lead: "No es necesario que tengas definida una solución. Contame dónde sentís que perdés más tiempo y vemos cómo podemos trabajar juntos.",
    copy: "Copiar el email", copied: "Email copiado",
    name: "Tu nombre", company: "Empresa", email: "Email", challenge: "¿En qué te gustaría crecer?",
    submit: "Enviar consulta", sending: "Enviando",
    required: "Completá este campo.", invalidEmail: "Revisá el email, parece incompleto.",
    tooShort: "Contame un poco más, con una o dos frases alcanza.",
    success: "Recibí tu consulta. Te respondo por email.",
    error: `No se pudo enviar. Escribime a ${EMAIL} y lo vemos por ahí.`,
  },
  en: {
    title: "Let’s talk about your ", script: "business",
    lead: "You don’t need to have a solution in mind. Tell me where you feel you lose the most time and we’ll see how we can work together.",
    copy: "Copy the email address", copied: "Email copied",
    name: "Your name", company: "Company", email: "Email", challenge: "Where would you like to grow?",
    submit: "Send enquiry", sending: "Sending",
    required: "Please fill in this field.", invalidEmail: "Check the email address, it looks incomplete.",
    tooShort: "Tell me a little more, one or two sentences is enough.",
    success: "I received your enquiry. I’ll reply by email.",
    error: `It could not be sent. Write to ${EMAIL} and we’ll continue there.`,
  },
} as const;

export default function HomeContact({ es }: { es: boolean }) {
  const t = COPY[es ? "es" : "en"];
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<FormState>("idle");
  const [hasStarted, setHasStarted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setErrors({});
    setStatus("idle");
  }, [es]);

  const validateField = (name: FieldName, value: string) => {
    const trimmed = value.trim();
    if (name === "company") return "";
    if (!trimmed) return t.required;
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return t.invalidEmail;
    if (name === "challenge" && trimmed.length < 20) return t.tooShort;
    return "";
  };

  const updateValue = (name: keyof typeof values, value: string) => {
    setValues(current => ({ ...current, [name]: value }));
    if (!hasStarted && name !== "website") {
      setHasStarted(true);
      trackEvent("contact_form_start", { location: "contact_section" });
    }
  };

  const handleBlur = (name: FieldName) => {
    if (!values[name].trim() && !errors[name]) return;
    setErrors(current => ({ ...current, [name]: validateField(name, values[name]) }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fieldNames: FieldName[] = ["name", "email", "challenge"];
    const nextErrors = fieldNames.reduce<Partial<Record<FieldName, string>>>((result, name) => {
      const message = validateField(name, values[name]);
      if (message) result[name] = message;
      return result;
    }, {});

    setErrors(nextErrors);
    const firstInvalid = fieldNames.find(name => nextErrors[name]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("sending");
    const origin = getAttribution();
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, origin }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(INITIAL_VALUES);
      setHasStarted(false);
      trackEvent("contact_form_submit", { location: "contact_section", source: origin?.source || "desconocido" });
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const fields: Array<{ name: FieldName; type: string; label: string; autoComplete: string }> = [
    { name: "name", type: "text", label: t.name, autoComplete: "name" },
    { name: "company", type: "text", label: t.company, autoComplete: "organization" },
    { name: "email", type: "email", label: t.email, autoComplete: "email" },
  ];

  return (
    <section id="contacto" className="home-contact">
      <div className="wrap">
        <h2 data-reveal="up">{t.title}<em>{t.script}</em></h2>
        <div className="contact-columns" data-reveal="stagger">
          <div>
            <p className="contact-lead">{t.lead}</p>
            <div className="contact-mail">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/icons/icon-mail.svg" width={26} height={26} alt="" />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" onClick={copyEmail} aria-label={t.copy}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/icons/icon-copy.svg" width={18} height={18} alt="" />
              </button>
              <span role="status">{copied ? t.copied : ""}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {fields.map(field => (
              <div key={field.name} className={`contact-field${field.name === "email" ? " wide" : ""}`}>
                <input
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={field.type}
                  placeholder=" "
                  required={field.name !== "company"}
                  autoComplete={field.autoComplete}
                  value={values[field.name]}
                  onChange={event => updateValue(field.name, event.target.value)}
                  onBlur={() => handleBlur(field.name)}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
                />
                <label htmlFor={`contact-${field.name}`}>{field.label}</label>
                {errors[field.name] ? <p id={`contact-${field.name}-error`} role="alert">{errors[field.name]}</p> : null}
              </div>
            ))}
            <div className="contact-field wide">
              <textarea
                id="contact-challenge"
                name="challenge"
                rows={4}
                placeholder=" "
                required
                maxLength={2000}
                value={values.challenge}
                onChange={event => updateValue("challenge", event.target.value)}
                onBlur={() => handleBlur("challenge")}
                aria-invalid={Boolean(errors.challenge)}
                aria-describedby={errors.challenge ? "contact-challenge-error" : undefined}
              />
              <label htmlFor="contact-challenge">{t.challenge}</label>
              {errors.challenge ? <p id="contact-challenge-error" role="alert">{errors.challenge}</p> : null}
            </div>

            <div className="contact-trap" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={event => updateValue("website", event.target.value)} />
            </div>

            <div className="contact-send wide">
              <button type="submit" className="home-button" disabled={status === "sending"}>{status === "sending" ? t.sending : t.submit}</button>
              <p aria-live="polite">
                {status === "success" ? t.success : status === "error" ? t.error : ""}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
