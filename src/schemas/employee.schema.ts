import { z } from "zod";

export const personalInfoSchema = z.object({
  dni: z
    .string()
    .min(1, { error: "Campo requerido" })
    .regex(/^\d*$/, { error: "El dni solo debe contener números." })
    .length(8, { error: "El dni debe tener 8 dígitos." }),
  primerNombre: z.string().min(1, { error: "Campo requerido" }).max(50, {
    error: "El campo debe tener como máximo 50 caracteres.",
  }),
  segundoNombre: z.string().max(50, {
    error: "El campo debe tener hasta 50 caracteres.",
  }),
  genero: z.enum(["0", "1", "2"], {
    error: "Selecciona un género.",
  }),
  fechaNacimiento: z.string().min(1, { error: "Campo requerido" }),
  apellidoPaterno: z.string().min(1, "Campo requerido.").max(50, {
    error: "El campo debe tener hasta 50 caracteres.",
  }),
  apellidoMaterno: z.string().optional(),
  foto: z.string().optional(),
});

export const corporationInfoSchema = z.object({
  departamentoId: z.string().min(1, { error: "Campo requerido" }),
  areaId: z.string().min(1, { error: "Campo requerido" }),
  puestoId: z.string().min(1, { error: "Campo requerido" }),
  nacionalidadId: z.string().min(1, { error: "Campo requerido" }),
  telefonoPaisId: z.string().optional(),
  telefono: z
    .string()
    .regex(/^\d*$/, { error: "El teléfono solo debe contener números." })
    .max(15, { error: "El teléfono debe tener hasta 15 dígitos." }),
  supervisorId: z.string().optional(),
  fechaInicioContrato: z.string().min(1, { error: "Campo requerido" }),
  fechaFinContrato: z.string().optional(),
});

export const authInfoSchema = z.object({
  email: z
    .string()
    .min(1, { error: "Campo requerido" })
    .pipe(z.email({ error: "Correo inválido." })),
  password: z.string().min(1, { error: "Campo requerido" }),
  confirmPassword: z.string(),
  rolId: z.string().min(1, { error: "Selecciona un rol." }),
});

export const employeeSchema = personalInfoSchema
  .extend(corporationInfoSchema.shape)
  .extend(authInfoSchema.shape)
  .refine((data) => data.confirmPassword === data.password, {
    error: "Las contraseñas no coinciden.",
    path: ["confirmPassword"],
  });

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

export const stepFields: Record<number, (keyof EmployeeFormValues)[]> = {
  0: Object.keys(personalInfoSchema.shape) as (keyof EmployeeFormValues)[],
  1: Object.keys(corporationInfoSchema.shape) as (keyof EmployeeFormValues)[],
  2: Object.keys(authInfoSchema.shape) as (keyof EmployeeFormValues)[],
};
