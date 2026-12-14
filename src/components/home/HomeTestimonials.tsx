"use client";

import { useState } from "react";
import Image from "next/image";
import { REVIEW_DATA } from "@/src/components/sections/TestimoniosSection";

// Solo clientes con nombre y empresa. El texto se muestra tal cual lo escribieron.
const ORDER = ["camilo-angari", "matearte", "pearl-connexions", "cristian-payret"];
const VOICES = ORDER.map(id => REVIEW_DATA.find(review => review.id === id)!);
const IN_ENGLISH = new Set(["camilo-angari", "pearl-connexions"]);
const hasPortrait = (src?: string) => Boolean(src) && !src!.includes("noimage");

export default function HomeTestimonials({ es }: { es: boolean }) {
  const [active, setActive] = useState(0);
  const total = VOICES.length;
  const go = (step: number) => setActive(current => (current + step + total) % total);
  const previous = VOICES[(active - 1 + total) % total];
  const next = VOICES[(active + 1) % total];

  return (
    <section className="home-voices" aria-roledescription="carousel" aria-label={es ? "Lo que dicen los clientes" : "What clients say"}>
      <p className="voice-side before" aria-hidden="true">{previous.body}</p>
      <p className="voice-side after" aria-hidden="true">{next.body}</p>
      <div className="wrap" data-reveal="up">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="voice-mark" src="/home/icons/icon-quote.svg" width={44} height={44} alt="" />
        <div className="voice-stack" aria-live="polite">
          {VOICES.map((voice, index) => (
            <figure key={voice.id} className={index === active ? "active" : ""} aria-hidden={index !== active}>
              <blockquote lang={IN_ENGLISH.has(String(voice.id)) ? "en" : "es"}>{voice.body}</blockquote>
              <figcaption>
                {hasPortrait(voice.profileImage) ? <Image className="voice-face" src={voice.profileImage!} width={44} height={44} alt="" /> : null}
                <span><strong>{voice.author}</strong>{voice.role}, {voice.company}</span>
                {voice.companyLogo ? <Image className="voice-logo" src={voice.companyLogo} width={44} height={44} alt="" /> : null}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="voice-controls">
          <button type="button" className="voice-button" onClick={() => go(-1)} aria-label={es ? "Testimonio anterior" : "Previous testimonial"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/icons/icon-prev.svg" width={22} height={22} alt="" />
          </button>
          <div className="voice-progress">
            {VOICES.map((voice, index) => (
              <button
                key={voice.id}
                type="button"
                className={index === active ? "active" : ""}
                onClick={() => setActive(index)}
                aria-label={`${es ? "Testimonio de" : "Testimonial from"} ${voice.author}`}
                aria-current={index === active}
              />
            ))}
          </div>
          <button type="button" className="voice-button filled" onClick={() => go(1)} aria-label={es ? "Testimonio siguiente" : "Next testimonial"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/icons/icon-next.svg" width={22} height={22} alt="" />
          </button>
        </div>
      </div>
    </section>
  );
}
