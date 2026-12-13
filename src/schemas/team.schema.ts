import { z } from "zod";

export const teamSchema = z.object({
  name: z.string().min(1, "El nombre del equipo es requerido"),
  leader: z.string().min(1, "El líder del equipo es requerido"),
  members: z.array(z.string()).optional(),
});

export type TeamFormValues = z.infer<typeof teamSchema>;
