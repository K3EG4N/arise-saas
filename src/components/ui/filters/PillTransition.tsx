import { useEffect, useState, type ReactNode } from "react";

interface IPillTransition {
  show: boolean;
  children: ReactNode;
}

export const PillTransition = ({ show, children }: IPillTransition) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setExpanded(show));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [show]);

  return (
    <div
      inert={!show}
      className={`grid transition-[grid-template-columns] duration-200 ease-out motion-reduce:transition-none ${
        expanded ? "grid-cols-[1fr]" : "grid-cols-[0fr]"
      }`}
    >
      <div className="min-w-0 overflow-clip [overflow-clip-margin:4px]">
        <div
          className={`w-max origin-left pr-2 transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none ${
            expanded ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
