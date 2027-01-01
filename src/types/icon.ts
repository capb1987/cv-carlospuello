import { z } from "astro/zod";
import { skillSchema } from "@/schemas/iconsSchema";

export type Skill = z.infer<typeof skillSchema>;
