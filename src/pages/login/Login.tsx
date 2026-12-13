import { resolveIcon } from "@/icons/resolveIcon";
import { LoginBrand } from "./components/LoginBrand";
import { LoginCard } from "./components/LoginCard";
import { LoginForm } from "./components/LoginForm";
import { LoginHero } from "./components/LoginHero";

export const Login = () => (
  <section className="flex min-h-screen w-full gap-4 bg-[#fbfcfb] p-4 text-[#0f1a15]">
    <LoginHero />

    <div className="flex flex-1 flex-col items-center justify-center gap-4.5 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(0,168,107,.07),transparent_70%)] p-8 lg:min-w-140">
      <div className="lg:hidden">
        <LoginBrand />
      </div>

      <LoginCard
        title="Bienvenido de vuelta"
        description="Ingresa con tu cuenta de la organización."
      >
        <LoginForm />
      </LoginCard>

      <p className="m-0 flex items-center gap-1.5 text-xs text-[#6b7a72]">
        {resolveIcon("lock").element}
        Conexión cifrada · Tus datos están protegidos
      </p>
    </div>
  </section>
);
