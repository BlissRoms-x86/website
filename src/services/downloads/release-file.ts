import { z } from "zod";

export const releaseFileSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("changelog"), text: z.string().min(1) }),
  z.object({
    kind: z.literal("checksum"),
    algorithm: z.string(),
    text: z.string().regex(/^[a-f0-9]+$/i),
  }),
]);
