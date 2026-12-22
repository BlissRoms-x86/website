import { z } from "zod";

const path = z
  .string()
  .regex(/^(Official|OTA)\//)
  .refine(
    (value) =>
      !value.includes("\\") &&
      value.split("/").every((part) => part && part !== "." && part !== ".."),
    "Expected a relative SourceForge file path",
  );

export const assetSchema = z.object({
  path,
  format: z.enum(["iso", "zip", "img", "rpm"]),
  buildDate: z.iso.date().nullable(),
  modified: z.iso.date().nullable(),
  size: z.string().min(1).nullable(),
  architecture: z.enum(["x86", "x86_64"]).nullable(),
  edition: z.enum(["GApps", "OpenGApps", "FOSS", "Vanilla"]).nullable(),
  target: z.enum(["Generic", "Surface", "Go", "x86_64_tablet"]).nullable(),
  changelog: path.nullable(),
  checksums: z.array(path),
});

export const categorySchema = z.enum(["iso", "ota", "legacy"]);

const release = z.object({
  id: z.string().min(1),
  category: categorySchema,
  series: z.string().min(1),
  version: z
    .string()
    .regex(/^\d+(?:\.\d+)+$/)
    .nullable(),
  assets: z.array(assetSchema).min(1),
});

export const catalogSchema = z.object({
  releases: z.array(release).min(1),
});

export type Release = z.infer<typeof release>;
