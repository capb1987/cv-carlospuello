import { z } from "astro/zod";

export const skillSchema = z.object({
  name: z.string(),
  icon: z.string(),
});
