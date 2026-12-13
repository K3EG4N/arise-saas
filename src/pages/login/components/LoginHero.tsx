import { LoginBrand } from "./LoginBrand";
import { ProfileStack } from "./ProfileStack";

const FOOTER_LINKS = ["Privacidad", "Términos", "Ayuda"];

export const LoginHero = () => (
  <div className="hidden min-w-0 flex-[1.2_1_0] flex-col items-center justify-between gap-8 px-10 py-7 lg:flex">
    <div className="w-full max-w-150">
      <LoginBrand />
    </div>

    <div className="flex w-full max-w-150 flex-col gap-6">
      <span className="bg-jade-50 text-jade-800 inline-flex h-7 items-center gap-2 self-start rounded-full px-3 text-xs font-medium">
        <span className="bg-jade-500 size-1.5 rounded-full" />
        Gestión de personas
      </span>

      <h1 className="font-display m-0 text-[54px] leading-[1.05] font-semibold tracking-[-0.025em]">
        Todo tu equipo,
        <br />
        <span className="text-jade-600">ordenado y al día.</span>
      </h1>

      <p className="m-0 max-w-120 text-base leading-relaxed text-[#5b6b63]">
        Áreas, puestos y colaboradores en un solo espacio, siempre actualizados.
      </p>

      <ProfileStack />
    </div>

    <div className="flex w-full max-w-150 gap-5 text-xs text-[#8a968f]">
      <span>© {new Date().getFullYear()} Arise</span>
      {FOOTER_LINKS.map((link) => (
        <a
          key={link}
          href="#"
          className="text-[#8a968f]! hover:text-[#5b6b63]!"
        >
          {link}
        </a>
      ))}
    </div>
  </div>
);
