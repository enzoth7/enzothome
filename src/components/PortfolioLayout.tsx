"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/src/components/LocalLink";
import { Hurricane } from "next/font/google";
import { useLanguage } from "@/src/context/LanguageContext";
import { trackEvent } from "@/src/lib/analytics";
import { INSTAGRAM_URL } from "@/src/constants/seo";
import "./portfolio.css";

const hurricane = Hurricane({ subsets: ["latin"], weight: "400", variable: "--portfolio-script" });

const SOCIAL_LINKS = [
  { name: "Instagram", href: INSTAGRAM_URL, icon: "/home/icons/icon-instagram.svg", size: 19 },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/enzothome/", icon: "/home/icons/icon-linkedin.svg", size: 17 },
  { name: "Fiverr", href: "https://es.fiverr.com/enzoth98", icon: "/home/icons/icon-fiverr.svg", size: 18 },
  { name: "GitHub", href: "https://github.com/enzoth7", icon: "/home/icons/icon-github.svg", size: 19 },
] as const;

type PortfolioLayoutProps = {
  children: ReactNode;
  /** The header sits on top of the first section, in warm white. */
  overlay?: boolean;
  className?: string;
  /** A link at the top of the footer, such as back to all cases. */
  footerBack?: { href: string; label: string };
};

export default function PortfolioLayout({ children, overlay = false, className = "", footerBack }: PortfolioLayoutProps) {
  const { language, toggleLanguage } = useLanguage();
  const es = language === "es";
  return (
    <div className={`portfolio ${hurricane.variable} ${className}`}>
      <header className={`folio-navigation wrap${overlay ? " overlay" : ""}`}>
        <Link href="/" aria-label="Enzo Thome"><Image src="/home/logo-et.webp" width={98} height={30} alt="" className="folio-mark" priority /></Link>
        <nav aria-label={es ? "Navegación principal" : "Main navigation"}>
          <Link href="/projects">{es ? "Casos" : "Cases"}</Link>
          <Link href="/services">{es ? "Servicios" : "Services"}</Link>
          <Link href="/about-me">{es ? "Sobre mí" : "About"}</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <div className="folio-actions">
          <button type="button" onClick={toggleLanguage} aria-label={es ? "Switch to English" : "Cambiar a español"}>{language.toUpperCase()}</button>
          <Link className="folio-button nav-contact" href="/#contacto" onClick={() => trackEvent("contact_cta_click", { location: "navbar" })}>{es ? "Contame tu situación" : "Get in touch"}</Link>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer className="folio-footer">
        <div className="wrap">
          {footerBack && <Link href={footerBack.href} className="folio-footer-back">{footerBack.label}</Link>}
          <Link href="/" aria-label="Enzo Thome"><Image src="/home/logo-et.webp" width={190} height={58} alt="" className="folio-footer-mark" /></Link>
          <div className="folio-footer-base">
            <p>© {new Date().getFullYear()} Enzo Thome</p>
            <nav aria-label={es ? "Redes y perfiles" : "Social profiles"}>
              {SOCIAL_LINKS.map(link => (
                <a key={link.name} href={link.href} target="_blank" rel="noreferrer" aria-label={link.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={link.icon} width={link.size} height={link.size} alt="" />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
