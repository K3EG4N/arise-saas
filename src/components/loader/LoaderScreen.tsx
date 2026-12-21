import { useEffect, useState } from "react";
import "../../styles/Loader.css";

const LOGO_PATHS = [
  { d: "M6 30 A18 18 0 0 1 42 30 Z", fillOpacity: 1 },
  {
    d: "M8.5 35 H39.5 A2.5 2.5 0 0 1 39.5 40 H8.5 A2.5 2.5 0 0 1 8.5 35 Z",
    fillOpacity: 1,
  },
  {
    d: "M16 43 H32 A2 2 0 0 1 32 47 H16 A2 2 0 0 1 16 43 Z",
    fillOpacity: 0.45,
  },
];

const PHRASES = [
  "Preparando tu espacio…",
  "Ajustando equipos…",
  "Acomodando áreas y puestos…",
  "Poniendo a cada persona en su lugar…",
  "Revisando los cumpleaños del mes…",
  "Casi listo…",
];

const PHRASE_INTERVAL_MS = 1800;
const EXIT_DURATION_MS = 450;

const LoaderContent = ({ exiting }: { exiting: boolean }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((current) => (current + 1) % PHRASES.length),
      PHRASE_INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, []);

  const previous = (index - 1 + PHRASES.length) % PHRASES.length;
  const progress = ((index + 1) / PHRASES.length) * 100;

  return (
    <div
      className={
        exiting ? "loader-screen loader-screen--exiting" : "loader-screen"
      }
    >
      <div className="loader-center">
        <svg
          className="loader-mark"
          viewBox="4 9.5 40 40"
          role="img"
          aria-label="Cargando Arise"
        >
          <defs>
            <linearGradient
              id="loaderBrandGrad"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="47"
              x2="0"
              y2="12"
            >
              <stop offset="0" stopColor="#007C52" />
              <stop offset="1" stopColor="#0ABF79" />
            </linearGradient>
          </defs>
          {LOGO_PATHS.map(({ d, fillOpacity }, i) => (
            <path
              key={i}
              d={d}
              fillOpacity={fillOpacity}
              className="loader-mark-path"
              style={{
                animationDelay: `${(LOGO_PATHS.length - 1 - i) * 0.16}s`,
              }}
            />
          ))}
        </svg>

        <div className="loader-phrases" aria-live="polite">
          {PHRASES.map((phrase, i) => (
            <span
              key={phrase}
              className={[
                "loader-phrase",
                i === index && "loader-phrase--current",
                i === previous && "loader-phrase--previous",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {phrase}
            </span>
          ))}
        </div>

        <div className="loader-progress" aria-hidden="true">
          <div
            className="loader-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export function LoaderScreen({ loading }: { loading: boolean }) {
  const [mounted, setMounted] = useState(loading);

  if (loading && !mounted) setMounted(true);

  useEffect(() => {
    if (loading || !mounted) return;
    const timeout = setTimeout(() => setMounted(false), EXIT_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [loading, mounted]);

  if (!mounted) return null;

  return <LoaderContent exiting={!loading} />;
}
