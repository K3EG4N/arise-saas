import type { ComponentType, SVGProps } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

interface IStatusPage {
  code: string;
  title: string;
  description: string;
  illustration: ComponentType<SVGProps<SVGSVGElement>>;
}

export const StatusPage = ({
  code,
  title,
  description,
  illustration: Illustration,
}: IStatusPage) => {
  const navigate = useNavigate();

  return (
    <div className="flex size-full flex-col items-center justify-center px-6 text-center">
      <Illustration aria-hidden="true" className="h-auto w-64 max-w-full" />

      <span className="font-display bg-jade-50 text-jade-700 mt-4 rounded-full px-3 py-1 text-xs font-semibold tracking-[0.15em]">
        {code}
      </span>

      <h2 className="font-display mt-3 mb-0 text-2xl font-semibold text-stone-800">
        {title}
      </h2>

      <p className="mt-1.5 mb-0 max-w-72 text-sm text-stone-500">
        {description}
      </p>

      <Button
        className="mt-6"
        type="primary"
        size="large"
        onClick={() => navigate(-1)}
      >
        Volver
      </Button>
    </div>
  );
};
