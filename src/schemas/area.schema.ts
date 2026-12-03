import z from "zod";

export const areaSchema = z.object({
  name: z.string().min(1, { error: "El nombre es requerido" }),
  description: z.string().optional(),
  department: z.string().min(1, { error: "El departamento es requerido" }),
});

export type AreaFormValues = z.infer<typeof areaSchema>;
