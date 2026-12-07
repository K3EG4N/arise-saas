import z from "zod";

export const departmentSchema = z.object({
  name: z.string().min(1, { error: "El nombre es requerido" }),
  description: z.string().optional(),
});

export type DepartmentFormValues = z.infer<typeof departmentSchema>;
