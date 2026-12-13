import { Button } from "antd";
import { useNavigate } from "react-router-dom";

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex size-full flex-col items-center justify-center px-6 text-center">
      <span
        aria-hidden="true"
        className="font-display text-jade-500/80 text-[120px] leading-none font-semibold tracking-[-0.04em] select-none"
      >
        404
      </span>

      <h2 className="font-display mt-4 mb-0 text-xl font-semibold text-stone-800">
        Esta sección aún no está disponible
      </h2>

      <p className="mt-2 mb-0 max-w-80 text-sm leading-relaxed text-stone-500">
        Estamos trabajando en ella. Mientras tanto, puedes volver a la página
        anterior.
      </p>

      <Button className="mt-6" size="large" onClick={() => navigate(-1)}>
        Volver
      </Button>
    </div>
  );
};
