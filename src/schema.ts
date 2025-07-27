import { z } from "zod";

const SpaceLinksSchema = z.object({
  webui: z.string(),
});

const SpaceSchema = z.object({
  spaceOwnerId: z.string(),
  createdAt: z
    .string()
    .refine((date) => !isNaN(Date.parse(date)), { message: "Invalid date" }),
  authorId: z.string(),
  homepageId: z.string(),
  description: z.string().nullable(),
  icon: z.any().nullable(), // icon is null, could be refined if structure known
  status: z.string(),
  name: z.string(),
  key: z.string(),
  id: z.string(),
  type: z.string(),
  _links: SpaceLinksSchema,
  currentActiveAlias: z.string(),
});

const ResponseLinksSchema = z.object({
  base: z.string(),
});

export const SpacesResponseSchema = z.object({
  results: z.array(SpaceSchema),
  _links: ResponseLinksSchema,
});
