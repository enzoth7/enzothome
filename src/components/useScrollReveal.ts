import { useEffect } from "react";

/**
 * Hace aparecer los bloques marcados con data-reveal a medida que entran en pantalla.
 * Sin JavaScript, o con movimiento reducido, todo se ve desde el principio.
 * data-reveal="stagger" hace aparecer los hijos uno detrás del otro.
 */
export function useScrollReveal(rootSelector: string) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    for (const target of targets) {
      if (target.dataset.reveal === "stagger") {
        Array.from(target.children).forEach((child, index) => (child as HTMLElement).style.setProperty("--reveal-i", String(index)));
      }
    }
    root.classList.add("reveal-ready");

    const timers: number[] = [];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        target.classList.add("revealed");
        observer.unobserve(target);
        // Cuando termina, se sacan las reglas de aparición para no pisar los efectos propios (hover, etc.).
        const steps = target.dataset.reveal === "stagger" ? target.children.length : 1;
        timers.push(window.setTimeout(() => target.classList.add("reveal-done"), 1100 + steps * 110));
      }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });

    targets.forEach(target => observer.observe(target));
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, [rootSelector]);
}
