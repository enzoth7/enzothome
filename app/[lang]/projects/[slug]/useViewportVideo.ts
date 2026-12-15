import { useEffect, useRef } from "react";

/** Plays a muted loop only while it is on screen, and never with reduced motion. */
export function useViewportVideo(sources?: { web: string; mobile: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) { video.pause(); return; }
      if (sources && !video.getAttribute("src")) video.src = window.matchMedia("(max-width: 800px)").matches ? sources.mobile : sources.web;
      video.muted = true;
      video.play().catch(() => {});
    }, { threshold: 0.05 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [sources]);
  return ref;
}
