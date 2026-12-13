import z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { error: "Ingresa tu correo" })
    .pipe(z.email({ error: "Correo inválido." })),
  password: z.string().min(1, { error: "Ingresa tu contraseña" }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
