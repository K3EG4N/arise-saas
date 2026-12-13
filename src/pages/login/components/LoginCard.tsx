import type { ReactNode } from "react";

interface LoginCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export const LoginCard = ({ title, description, children }: LoginCardProps) => (
  <div className="w-full max-w-110 rounded-3xl border border-[#e6ece8] bg-white px-10 pt-10 pb-9 shadow-[0_1px_2px_rgba(16,24,20,.04),0_24px_56px_-24px_rgba(16,24,20,.20)]">
    <div className="mb-7 flex flex-col">
      <h2 className="font-display m-0 text-[30px] leading-tight font-semibold tracking-[-0.02em]">
        {title}
      </h2>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#6b7a72]">
        {description}
      </p>
    </div>
    {children}
  </div>
);
