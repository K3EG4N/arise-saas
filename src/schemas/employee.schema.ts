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
  genero: z.enum(["male", "female", "other"], {
    error: "Selecciona un género.",
  }),
  fechaNacimiento: z.string().min(1, { error: "Campo requerido" }),
  apellidoPaterno: z.string().min(1, "Campo requerido.").max(50, {
    error: "El campo debe tener hasta 50 caracteres.",
  }),
  apellidoMaterno: z.string().optional(),
});

// export const corporationInfoSchema = z.object({
//   puesto: z.string().min(1, "El puesto es requerido."),
//   fechaContrato: z.string().min(1, "La fecha de contrato es requerida."),
// });

// export const authInfoSchema = z.object({
//   email: z.string().min(1, "El correo es requerido.").email("Correo inválido."),
// });

export const employeeSchema = personalInfoSchema;
//   .merge(corporationInfoSchema)
//   .merge(authInfoSchema);

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

export const stepFields: Record<number, (keyof EmployeeFormValues)[]> = {
  0: Object.keys(personalInfoSchema.shape) as (keyof EmployeeFormValues)[],
  //   1: Object.keys(corporationInfoSchema.shape) as (keyof EmployeeFormValues)[],
  //   2: Object.keys(authInfoSchema.shape) as (keyof EmployeeFormValues)[],
};
