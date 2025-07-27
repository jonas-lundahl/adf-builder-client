import client from "./axios.ts";
import { SpacesResponseSchema } from "./schema.ts";

export async function getSpaces() {
  return SpacesResponseSchema.parse((await client.get(`/spaces`)).data);
}
