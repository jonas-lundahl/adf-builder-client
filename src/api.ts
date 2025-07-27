import client from "./axios.ts";
import { SpacesResponseSchema } from "./schema.ts";

export async function getSpaces() {
  return SpacesResponseSchema.parse((await client.get(`/spaces`)).data);
}

export async function getPages(id?: string) {
  return (
    await client.get(`/pages${id ? `/${id}?body-format=atlas_doc_format` : ``}`)
  ).data;
}
