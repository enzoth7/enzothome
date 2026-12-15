"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { useLanguage } from "@/src/context/LanguageContext";
import { INSTAGRAM_URL } from "@/src/constants/seo";
import { caseReviews } from "@/src/data/case-reviews";
import { caseStudies } from "@/src/data/case-studies";
import { trackEvent } from "@/src/lib/analytics";
import { useScrollReveal } from "@/src/components/useScrollReveal";
import HomeContact from "./HomeContact";
import HomeTestimonials from "./HomeTestimonials";
import "./home.css";

type Bilingual = { es: string; en: string };
const both = (es: string, en: string): Bilingual => ({ es, en });
const coverOf = (slug: string) => caseStudies.find(item => item.slug === slug)!.cover!;

function syncPanelVideo(video: HTMLVideoElement | null, isActive: boolean) {
  if (!video) return;
  if (!isActive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { video.pause(); return; }
  video.muted = true;
  video.play().catch(() => {});
}

const PRESS_URL = "https://www.eltelegrafo.com/2026/12/hoy-encuentro-entre-emprendedores-ante-desafio-de-la-inteligencia-artificial/";

const SYSTEM_SHOTS = [["sys-resumen", 368], ["sys-matearte", 467], ["sys-pearl", 467], ["sys-calendario", 368]] as const;
const WEB_SHOTS = [["web-matearte-nueva", 368], ["web-pearl-nueva", 368], ["web-polarist", 368], ["web-rumbo", 368]] as const;

const WORKING = [
  {
    slug: "matearte", name: "MateArte", logo: "/home/logo-matearte.webp",
    line: both("Pedidos, producción y clientes en un solo tablero", "Orders, production and customers on one dashboard"),
    video: { src: "/home/panel-matearte-completo.mp4", poster: "/home/panel-matearte-completo-poster.webp" },
    review: { ...caseReviews.matearte, role: both("Director de MateArte", "Director at MateArte"), face: "/testimonials/Richard Ortiz.jpg" },
  },
  {
    slug: "pearl-connexions", name: "Pearl Connexions", logo: "/home/logo-pearl.webp",
    line: both("De planillas sueltas a una fuente común", "From scattered spreadsheets to one shared source"),
    video: { src: "/home/panel-pearl.mp4", poster: "/home/panel-pearl-poster.webp" },
    review: { ...caseReviews.pearl, role: both("Director de Pearl Connexions", "Director at Pearl Connexions"), face: "" },
  },
  {
    slug: "taxi-control", name: "Taxi Control", logo: "/home/logo-taxi.webp",
    line: both("Recaudación, flota y conductores al día", "Takings, fleet and drivers kept up to date"),
    video: { src: "/home/panel-taxi.mp4", poster: "/home/panel-taxi-poster.webp" },
  },
];

const PRODUCTS = [
  { id: "polarist-club", name: "Polarist", href: "https://polaristclub.com", text: both("Asesorías y formaciones para incorporar inteligencia artificial con claridad.", "Advisory and training to bring artificial intelligence into your work with clarity.") },
  { id: "miadmi", name: "Mi Admi", href: "https://miadmi.com", text: both("Calculá tu sueldo, aguinaldo, despido y otros gastos. Exclusivo para Uruguay.", "Work out your salary, year-end bonus, severance and other costs. Built for Uruguay.") },
  { id: "rumbo", name: "Rumbo Fijo", href: "https://rumbolisto.vercel.app", text: both("Planificá tu Working Holiday.", "Plan your Working Holiday.") },
  { id: "vianostra", name: "Via Nostra", href: "https://vianostra.vercel.app", text: both("Hallá tus raíces italianas desde Uruguay.", "Trace your Italian roots from Uruguay.") },
];

function Strip({ shots, reverse = false }: { shots: ReadonlyArray<readonly [string, number]>; reverse?: boolean }) {
  return (
    <div className={`cases-strip${reverse ? " reverse" : ""}`} aria-hidden="true" data-reveal="fade">
      {[...shots, ...shots, ...shots, ...shots].map(([name, width], index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={`${name}-${index}`} src={`/home/${name}.webp`} width={width} height={230} alt="" loading="lazy" />
      ))}
    </div>
  );
}

export default function HomePage() {
  const { language } = useLanguage();
  const es = language === "es";
  const [active, setActive] = useState(0);
  useScrollReveal(".portfolio.home");

  return (
    <PortfolioLayout overlay className="home">
      <section className="home-hero">
        <picture>
          <source media="(max-width: 800px)" srcSet="/home/hero-escenario-movil.webp" />
          <img src="/home/hero-escenario.webp" width={2400} height={1599} fetchPriority="high" alt={es ? "Enzo Thome en el escenario de Polarist Club" : "Enzo Thome on stage at Polarist Club"} />
        </picture>
        <div className="wrap">
          <div className="hero-copy">
            <h1>{es ? "Hola, soy" : "Hi, I’m"} <em>Enzo</em></h1>
            <p>{es
              ? "Transformo planillas, datos y procesos dispersos en un sistema que permite trabajar con más claridad y control en menor tiempo."
              : "I turn scattered spreadsheets, data and processes into one system, so your business runs with more clarity and control, in less time."}</p>
            <div className="hero-actions">
              <a className="home-button" href="#contacto" onClick={() => trackEvent("contact_cta_click", { location: "hero" })}>{es ? "Contame tu situación" : "Tell me your situation"}</a>
              <a className="folio-link" href="#casos">{es ? "Ver casos" : "See cases"}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="casos" className="home-cases">
        <Strip shots={SYSTEM_SHOTS} />
        <div className="wrap" data-reveal="zoom">
          <h2><Link href="/projects">{es ? "casos reales" : "real cases"}</Link></h2>
          <Link className="folio-link" href="/projects">{es ? "Ver todos los casos" : "See all cases"}</Link>
        </div>
        <Strip shots={WEB_SHOTS} reverse />
      </section>

      <section className="home-working">
        <div className="wrap">
          <div data-reveal="up">
            <h2>{es ? "Lo que ya está funcionando" : "What is already running"}</h2>
            <p className="working-lead">{es
              ? "Sistemas y webs que hoy ya están usando equipos y empresas todos los días."
              : "Systems and websites that teams and companies already use every day."}</p>
            <ul className="working-list" data-reveal="stagger">
              {WORKING.map((item, index) => (
                <li key={item.slug}>
                  <Link
                    href={`/projects/${item.slug}`}
                    className={index === active ? "active" : ""}
                    // En el celular el toque también dispara "mouse encima" y foco: solo cuentan donde hay mouse de verdad.
                    onMouseEnter={() => { if (window.matchMedia("(hover: hover)").matches) setActive(index); }}
                    onFocus={() => { if (window.matchMedia("(hover: hover)").matches) setActive(index); }}
                    onClick={event => {
                      // En pantallas táctiles el primer toque muestra el video del caso; para entrar está el enlace de abajo del video.
                      if (index !== active && window.matchMedia("(hover: none)").matches) {
                        event.preventDefault();
                        setActive(index);
                        document.querySelector(".working-stage")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                        return;
                      }
                      trackEvent("case_view", { case: item.slug, location: "home" });
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo} width={56} height={56} alt="" loading="lazy" />
                    <span><strong>{item.name}</strong>{item.line[language]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="working-stage" data-reveal="right">
            <div className="working-panel">
              {WORKING.map((item, index) => {
                const cover = coverOf(item.slug);
                if (item.video) {
                  return (
                    <video
                      key={item.slug}
                      ref={video => syncPanelVideo(video, index === active)}
                      className={index === active ? "active" : ""}
                      src={item.video.src}
                      poster={item.video.poster}
                      muted
                      loop
                      playsInline
                      preload={index === active ? "metadata" : "none"}
                      aria-label={cover.alt[language]}
                    />
                  );
                }
                return <Image key={item.slug} className={index === active ? "active" : ""} src={cover.src} alt={index === active ? cover.alt[language] : ""} fill sizes="(max-width: 800px) 89vw, 626px" />;
              })}
            </div>
            <Link className="folio-link working-open" href={`/projects/${WORKING[active].slug}`}
              onClick={() => trackEvent("case_view", { case: WORKING[active].slug, location: "home" })}>
              {es ? `Ver el caso de ${WORKING[active].name}` : `See the ${WORKING[active].name} case`}
            </Link>
            {WORKING.map((item, index) => item.review && index === active ? (
              <figure key={item.slug} className="working-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/icons/icon-quote-card.svg" width={28} height={28} alt="" />
                <blockquote lang={item.review.language}>{item.review.quote}</blockquote>
                <figcaption>
                  {item.review.face ? <Image src={item.review.face} width={44} height={44} alt="" /> : null}
                  <span><strong>{item.review.author}</strong>{item.review.role[language]}</span>
                </figcaption>
              </figure>
            ) : null)}
          </div>
        </div>
      </section>

      <section className="home-problem">
        <Image src="/home/planillas.webp" alt="" fill sizes="100vw" />
        <div className="wrap" data-reveal="stagger">
          <h2>{es ? "Todo vive en " : "Everything lives in "}<em>{es ? "planillas" : "spreadsheets"}</em></h2>
          <p>{es
            ? "Varias versiones del mismo archivo y datos repartidos en WhatsApp. Lo ordeno en un sistema interno a medida."
            : "Several versions of the same file and data scattered across WhatsApp. I bring it together in a custom internal system."}</p>
          <Link className="folio-link" href="/projects/aserradero">{es ? "Ver el caso del aserradero" : "See the sawmill case"}</Link>
        </div>
      </section>

      <section className="home-problem late">
        <Image src="/home/tarde.webp" alt="" fill sizes="100vw" />
        <div className="wrap" data-reveal="stagger">
          <h2>{es ? "Te enterás " : "You find out "}<em>{es ? "tarde" : "late"}</em></h2>
          <p>{es
            ? "La información llega tarde o no llega. Armo un flujo que te permite saber en cualquier momento qué pasa en tu empresa."
            : "Information arrives late, or not at all. I set up a flow that lets you know what is happening in your company at any moment."}</p>
          <Link className="folio-link" href="/projects/taxi-control">{es ? "Ver el caso de Taxi Control" : "See the Taxi Control case"}</Link>
        </div>
      </section>

      <HomeTestimonials es={es} />

      <section className="home-press">
        <div className="wrap">
          <div className="press-photos" data-reveal="stagger">
            <Image src="/home/evento-escenario.webp" width={1600} height={1066} sizes="(max-width: 800px) 89vw, 52vw" alt={es ? "Enzo Thome conversando en el escenario de Polarist Club, frente al público" : "Enzo Thome in conversation on the Polarist Club stage, in front of the audience"} />
            <Image src="/home/evento-charla.webp" width={1600} height={1066} sizes="(max-width: 800px) 45vw, 27vw" alt={es ? "Enzo Thome hablando con un micrófono y una tablet en la mano" : "Enzo Thome speaking with a microphone and a tablet in his hand"} />
            <Image src="/home/evento-publico.webp" width={1600} height={1066} sizes="(max-width: 800px) 45vw, 24vw" alt={es ? "El público de Polarist Club visto desde el escenario, de noche" : "The Polarist Club audience seen from the stage at night"} />
          </div>
          <div data-reveal="right">
            <h2>{es ? "Polarist Club, el encuentro que organizamos en " : "Polarist Club, the meetup we organised in "}<em>Paysandú</em></h2>
            <p>{es
              ? "El 12 de diciembre de 2026 reunimos a empresarios, profesionales y emprendedores para conversar sobre inteligencia artificial, automatización y digitalización. Lo organicé junto a Cristian Payret y Julieta Pérez, con el apoyo del Centro de Innovación y Emprendimientos de la Universidad ORT Uruguay."
              : "On 12 December 2026 we brought together business owners, professionals and entrepreneurs to talk about artificial intelligence, automation and digitalisation. I organised it with Cristian Payret and Julieta Pérez, with the support of the Centre for Innovation and Entrepreneurship at Universidad ORT Uruguay."}</p>
            <figure className="press-note">
              <blockquote lang="es" cite={PRESS_URL}>«Hoy, encuentro entre emprendedores ante desafío de la inteligencia artificial»</blockquote>
              <figcaption>{es ? "El Telégrafo, 12 de diciembre de 2026" : "El Telégrafo, 12 December 2026"}</figcaption>
              <a className="folio-link" href={PRESS_URL} target="_blank" rel="noreferrer">{es ? "Leer la nota en El Telégrafo" : "Read the article in El Telégrafo (in Spanish)"}</a>
            </figure>
          </div>
        </div>
      </section>

      <section className="home-products">
        <div className="wrap">
          <h2 data-reveal="up">{es ? "Otros productos que construí" : "Other products I have built"}</h2>
          <div className="product-grid" data-reveal="stagger">
            {PRODUCTS.map(product => (
              <a key={product.id} className="product-card" href={product.href} target="_blank" rel="noreferrer">
                <Image className="product-shot" src={`/home/producto-${product.id}-hq.webp`} alt="" fill sizes="(max-width: 800px) 89vw, 45vw" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="product-logo" src={`/home/prod-${product.id}-logo.webp`} width={48} height={48} alt="" loading="lazy" />
                <h3>{product.name}</h3>
                <p>{product.text[language]}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-instagram">
        <div className="wrap">
          <div className="ig-head" data-reveal="up">
            <p className="ig-handle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span><img src="/home/icons/icon-instagram-round.svg" width={30} height={30} alt="" /></span>
              @enzothomeuy
            </p>
            <a className="home-button dark" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/icons/icon-instagram-btn.svg" width={20} height={20} alt="" />
              {es ? "Seguime" : "Follow me"}
            </a>
          </div>
          <a className="ig-grid" data-reveal="stagger" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label={es ? "Ver las publicaciones de @enzothomeuy en Instagram" : "See @enzothomeuy’s posts on Instagram"}>
            {[1, 2, 3, 4].map(post => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={post} src={`/home/ig-${post}.webp`} width={312} height={400} alt="" loading="lazy" />
            ))}
          </a>
        </div>
      </section>

      <HomeContact es={es} />
    </PortfolioLayout>
  );
}
