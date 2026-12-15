import { useViewportVideo } from "./useViewportVideo";

/* Video del panel arriba del caso (el mismo del inicio). Se reproduce solo mientras se ve y nunca con "reducir movimiento". */
export default function CaseHeroVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useViewportVideo();
  return (
    <div className="pc-capture pc-video">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
    </div>
  );
}
