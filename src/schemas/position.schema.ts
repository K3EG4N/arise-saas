import z from "zod";

export const positionSchema = z.object({
  name: z.string().min(1, { error: "El nombre es requerido" }),
  description: z.string().optional(),
  area: z.string().min(1, { error: "El área es requerida" }),
  isLeadership: z
    .string()
    .min(1, { error: "Indique si es un puesto de liderazgo" }),
});

export type PositionFormValues = z.infer<typeof positionSchema>;
