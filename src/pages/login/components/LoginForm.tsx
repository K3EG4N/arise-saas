import { Button, Divider, Form } from "antd";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/ui/form/FormInput";
import { useAuthManagement } from "@/hooks/auth/useAuthManagement";
import { resolveIcon } from "@/utils/resolveIcon";
import { loginSchema, type LoginFormValues } from "@/schemas/login.schema";

export const LoginForm = () => {
  const { loading, handleLogin } = useAuthManagement();
  const methods = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = methods.handleSubmit((values) => handleLogin(values));

  return (
    <FormProvider {...methods}>
      <Form layout="vertical" onFinish={onSubmit} requiredMark={false}>
        <div className="mb-4 grid grid-cols-2 gap-2.5">
          <Button
            icon={resolveIcon("google").element}
            className="h-11! rounded-[10px]!"
          >
            Google
          </Button>
          <Button
            icon={resolveIcon("microsoft").element}
            className="h-11! rounded-[10px]!"
          >
            Microsoft
          </Button>
        </div>

        <Divider plain className="mt-0! mb-4!">
          <span className="text-xs text-[#8a968f]">o con tu correo</span>
        </Divider>

        <FormInput<LoginFormValues>
          name="email"
          label="Correo"
          type="email"
          size="large"
          //   placeholder="nombre@empresa.com"
        />

        <FormInput<LoginFormValues>
          name="password"
          label="Contraseña"
          type="password"
          size="large"
          //   placeholder="••••••••"
          rightLabel={
            <Button
              type="link"
              className="text-jade-700! hover:text-jade-600! h-auto! p-0! text-[13px]! font-medium"
            >
              ¿La olvidaste?
            </Button>
          }
        />

        <Button
          block
          type="primary"
          htmlType="submit"
          loading={loading}
          size="large"
          className="h-12! rounded-[10px]! mt-4! text-[15px]! font-semibold"
        >
          {loading ? "Ingresando…" : "Iniciar sesión"}
        </Button>

        <p className="m-0 mt-5 text-center text-[13px] text-[#5b6b63]">
          ¿No tienes cuenta?{" "}
          <Button
            type="link"
            className="text-jade-700! hover:text-jade-600! h-auto! p-0! text-[13px]! font-medium"
          >
            Regístrate
          </Button>
        </p>
      </Form>
    </FormProvider>
  );
};
