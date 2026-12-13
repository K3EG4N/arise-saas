import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import UnderConstruction from "@/assets/illustrations/under-construction.svg?react";

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex size-full flex-col items-center justify-center px-6 text-center">
      <UnderConstruction
        aria-hidden="true"
        className="h-auto w-70 max-w-full"
      />

      <span className="font-display text-jade-600 mt-6 text-sm font-semibold tracking-[0.2em]">
        404
      </span>

      <h2 className="font-display mt-2 mb-0 text-xl font-semibold text-stone-800">
        Estamos construyendo esta sección
      </h2>

      <p className="mt-2 mb-0 max-w-80 text-sm leading-relaxed text-stone-500">
        Pronto estará disponible. Mientras tanto, puedes volver a la página
        anterior.
      </p>

      <Button className="mt-6" size="large" onClick={() => navigate(-1)}>
        Volver
      </Button>
    </div>
  );
};
