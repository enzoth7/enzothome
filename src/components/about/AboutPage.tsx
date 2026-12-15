"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { useLanguage } from "@/src/context/LanguageContext";
import { trackEvent } from "@/src/lib/analytics";
import "./about.css";

type Bilingual = { es: string; en: string };
const both = (es: string, en: string): Bilingual => ({ es, en });

type Step = { years: string; place: Bilingual; logos: string[]; wide?: boolean; text?: Bilingual };

const PATH: Step[] = [
  { years: "2016", place: both("UTU, Uruguay", "UTU, Uruguay"), logos: ["utu"], text: both("Me gradué de bachillerato como Auxiliar Administrativo.", "I finished secondary school with an Administrative Assistant qualification.") },
  { years: "2017", place: both("PuntoCom, Uruguay", "PuntoCom, Uruguay"), logos: ["puntocom"], wide: true, text: both("Certificación en Microsoft Office.", "Microsoft Office certification.") },
  { years: "2018 - 2019", place: both("BPS, Uruguay", "BPS, Uruguay"), logos: ["bps"], text: both("Pasante administrativo: expedientes y archivo digital con plazos legales y confidencialidad.", "Administrative intern: case files and digital archive, with legal deadlines and confidentiality.") },
  { years: "2019 - 2021", place: both("Forbel S.A., Uruguay", "Forbel S.A., Uruguay"), logos: ["forbel"], text: both("Cuentas a pagar, pagos a proveedores, conciliaciones bancarias y planillas de control.", "Accounts payable, supplier payments, bank reconciliations and control spreadsheets.") },
  { years: "2021 - 2022", place: both("International House Dublín, Irlanda", "International House Dublin, Ireland"), logos: ["ih"], text: both("Inglés empresarial en International House y coordinación de recursos en Bidvest Noonan.", "Business English at International House and resource coordination at Bidvest Noonan.") },
  { years: "2022 - 2023", place: both("MyOtherNest, Irlanda", "MyOtherNest, Ireland"), logos: ["myothernest"], text: both("Recepción nocturna en un hotel del centro de la ciudad.", "Night reception at a hotel in the city centre.") },
  { years: "2023", place: both("Coderhouse", "Coderhouse"), logos: ["coderhouse"], text: both("Certificado en Data Analytics: mis primeros tableros y análisis de datos.", "Data Analytics certificate: my first dashboards and data analysis.") },
  { years: "2023 - 2024", place: both("Belambra, Francia", "Belambra, France"), logos: ["belambra"], text: both("Control de stock, compras y proveedores en una cadena hotelera de los Alpes franceses.", "Stock control, purchasing and suppliers at a hotel chain in the French Alps.") },
  { years: "2025", place: both("Google, IBM y Ceibal", "Google, IBM and Ceibal"), logos: ["google", "ibm", "ceibal"], text: both("Certificados en Google Data Analytics y en Python para ciencia de datos.", "Certificates in Google Data Analytics and in Python for data science.") },
  { years: "2025", place: both("Enzo Thome", "Enzo Thome"), logos: ["et"], text: both("Creación de soluciones digitales para empresas: automatizaciones, desarrollo web y tableros de gestión.", "Digital solutions for businesses: automations, web development and management dashboards.") },
  { years: "2026", place: both("Polarist", "Polarist"), logos: ["polaristclub"], text: both("COO y cofundador: gestión de operaciones, tecnología y finanzas en una empresa de asesorías y formaciones en inteligencia artificial.", "COO and co-founder: running operations, technology and finance at a company that offers artificial intelligence consulting and training.") },
];

const GALLERY = [
  { src: "/about/polarist-club.webp", width: 780, height: 1690, sizes: "(max-width: 800px) 45vw, 312px", alt: both("Enzo Thome frente al fondo de Polarist Club", "Enzo Thome in front of the Polarist Club backdrop") },
  { src: "/about/notebook-trabajo-ancho.webp", width: 1600, height: 842, sizes: "(max-width: 800px) 89vw, 640px", alt: both("Enzo Thome trabajando con una notebook en una oficina", "Enzo Thome working on a laptop in an office") },
  { src: "/about/costa.webp", width: 780, height: 825, sizes: "(max-width: 800px) 45vw, 312px", alt: both("Vista de la costa con palmeras y banderas desde una mesa con una notebook", "View of the waterfront with palm trees and flags from a table with a laptop") },
  { src: "/about/notebook-jardin.webp", width: 780, height: 825, sizes: "(max-width: 800px) 45vw, 312px", alt: both("Notebook con un diseño en pantalla sobre una mesa, frente a un jardín", "Laptop showing a design in progress on a table, facing a garden") },
  { src: "/about/endeavor-alto.webp", width: 1040, height: 1125, sizes: "(max-width: 800px) 45vw, 312px", alt: both("Tres personas con credenciales frente al cartel de Mega Experiencia Endeavor", "Three people wearing lanyards in front of the Mega Experiencia Endeavor sign") },
  { src: "/home/evento-escenario.webp", width: 1600, height: 1066, sizes: "(max-width: 800px) 45vw, 312px", alt: both("Enzo Thome conversando en el escenario de Polarist Club, frente al público", "Enzo Thome in conversation on the Polarist Club stage, in front of the audience") },
];

function useRevealOnScroll() {
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    list.classList.add("reveal-ready");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return listRef;
}

export default function AboutPage() {
  const { language } = useLanguage();
  const es = language === "es";
  const pathRef = useRevealOnScroll();

  return (
    <PortfolioLayout className="about">
      <section className="about-opening wrap">
        <figure>
          <Image src="/about/enzo-retrato-nitido.webp" width={1170} height={1462} quality={90} priority sizes="(max-width: 800px) 89vw, 608px" alt={es ? "Enzo Thome con gorra, sentado en una mesa al aire libre" : "Enzo Thome wearing a cap, sitting at a table outdoors"} />
        </figure>
        <div>
          <h1>{es ? "Me gustan las cosas fáciles y que " : "I like things that are easy and that "}<em>{es ? "funcionen" : "work"}</em></h1>
          <p>{es
            ? "Trabajo con análisis de datos, diseño de sistemas y desarrollo web. Pasé por el sector público y el privado en Uruguay, y por empresas en Irlanda y Francia. En todos lados aprendí lo mismo: la herramienta nunca es el objetivo, es únicamente el medio."
            : "I work with data analysis, systems design and web development. I have worked in the public and private sectors in Uruguay, and at companies in Ireland and France. Everywhere I learned the same thing: the tool is never the goal, it is only the means."}</p>
        </div>
      </section>

      <section className="about-statement">
        {es ? (
          <p className="wrap">Importa que <strong>la información sea clara</strong>, que <strong>el equipo pueda usarla</strong> y que cada solución <strong>mejore una parte concreta</strong> del negocio.</p>
        ) : (
          <p className="wrap">What matters is that <strong>the information is clear</strong>, that <strong>the team can use it</strong> and that every solution <strong>improves a specific part</strong> of the business.</p>
        )}
      </section>

      <section className="about-path wrap">
        <h2>{es ? "Mi recorrido" : "My path"}</h2>
        <ol ref={pathRef}>
          {PATH.map((step, index) => (
            <li key={`${step.years}-${step.logos[0]}`} className={index % 2 ? "flip" : ""}>
              <p className="path-years">{step.years}</p>
              <div className="path-card">
                <div className={`path-logos${step.logos.length > 1 ? " several" : ""}${step.wide ? " wide" : ""}`}>
                  {step.logos.map(logo => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={logo} src={`/about/logo-${logo}.webp`} alt="" loading="lazy" />
                  ))}
                </div>
                <div>
                  <h3>{step.place[language]}</h3>
                  {step.text ? <p>{step.text[language]}</p> : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-gallery">
        <div className="wrap">
          {GALLERY.map(photo => (
            <Image key={photo.src} src={photo.src} width={photo.width} height={photo.height} sizes={photo.sizes} alt={photo.alt[language]} />
          ))}
        </div>
      </section>

      <section className="about-closing wrap">
        <h2>{es ? "Trabajemos juntos" : "Let’s work together"}</h2>
        <Link className="home-button dark" href="/#contacto" onClick={() => trackEvent("contact_cta_click", { location: "about" })}>{es ? "Escribime" : "Write to me"}</Link>
      </section>
    </PortfolioLayout>
  );
}
