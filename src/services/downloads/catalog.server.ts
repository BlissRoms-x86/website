import catalog from "@/data/releases.json";

import { catalogSchema } from "./schemas";

export const { releases } = catalogSchema.parse(catalog);
