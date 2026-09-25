import AriseLogo from "../assets/arise-logo-vector.svg?react";
import { Button, Carousel, Divider, Flex, Form, Input, Typography } from "antd";
import { useAuthManagement } from "../hooks/auth/useAuthManagement";
import { Field } from "@/components/ui/Field";
import { useState } from "react";

export const Login = () => {
  const { loading, handleLogin } = useAuthManagement();
  const [request, setRequest] = useState({ email: "", password: "" });

  const handleSubmit = () => {
    handleLogin(request);
  };

  const slides = [
    {
      image: "/fondo1.png",
      title: "Todo tu equipo en un solo lugar",
      text: "Centraliza proyectos, tareas y conversaciones sin cambiar de herramienta.",
    },
    {
      image: "/fondo2.jfif",
      title: "Decisiones con información real",
      text: "Reportes claros y en tiempo real para actuar a tiempo.",
    },
  ];

  return (
    <section className="flex size-full p-2">
      <Form
        className="flex basis-full items-center justify-center px-8 md:basis-2/5"
        onFinish={handleSubmit}
      >
        <div className="w-full md:max-w-87.5 xl:max-w-100">
          <AriseLogo className="mx-auto mb-4 h-10 w-auto" />

          <Typography.Title level={2} className="mb-6 text-center">
            Bienvenido
          </Typography.Title>

          <Typography.Text className="mb-6 block text-center text-sm">
            Ingresa tus credenciales para iniciar sesión en tu cuenta
          </Typography.Text>

          <Flex gap={12}>
            <Button
              className="flex-1"
              style={{ height: 36 }}
              icon={
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png"
                  className="size-4"
                />
              }
            >
              Google
            </Button>

            <Button
              className="flex-1"
              style={{ height: 36 }}
              icon={
                <img
                  src="https://img.icons8.com/color/512/microsoft.png"
                  className="size-4.5"
                />
              }
            >
              Microsoft
            </Button>
          </Flex>

          <Divider>
            <span className="text-xs font-light text-gray-400">
              o continua con
            </span>
          </Divider>

          <Form.Item name="email">
            <Field label="Email">
              <Input
                style={{ height: 34 }}
                onChange={(e) =>
                  setRequest((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
              />
            </Field>
          </Form.Item>

          <Form.Item name="password">
            <Field label="Contraseña" rightLabel="Olvidaste tu contraseña?">
              <Input.Password
                style={{ height: 34 }}
                onChange={(e) =>
                  setRequest((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
              />
            </Field>
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            style={{ height: 36 }}
            className="w-full"
            loading={loading}
          >
            Iniciar Sesión
          </Button>

          <Typography.Text className="mt-6 block text-center">
            No tienes una cuenta?{" "}
            <Button type="link" style={{ padding: 0 }}>
              Regístrate
            </Button>
          </Typography.Text>
        </div>
      </Form>

      <div
        className={[
          "relative hidden basis-3/5 overflow-hidden rounded-lg md:block",
          "[&_.ant-carousel]:h-full [&_.slick-list]:h-full [&_.slick-slider]:h-full",
          "[&_.slick-slide]:h-full [&_.slick-track]:h-full",
          "[&_.slick-slide>div]:h-full [&_.slick-slide>div>div]:h-full",
        ].join(" ")}
      >
        <Carousel autoplay draggable={false}>
          {slides.map((slide) => (
            <div key={slide.image} className="h-full">
              <div className="relative h-full w-full">
                <img
                  src={slide.image}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-10 pb-16 text-white">
                  <h2 className="text-3xl font-semibold">{slide.title}</h2>
                  <p className="max-w-md text-white/80">{slide.text}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>

        {/* <AriseLogo2 className="fill-jade-600 pointer-events-none absolute top-6 right-6 z-10 h-10 w-auto" /> */}
      </div>
    </section>
  );
};
