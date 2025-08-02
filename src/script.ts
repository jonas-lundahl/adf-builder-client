import { prettifyError, ZodError } from "zod";
import { DocNodeSchema } from "@jonas-lundahl/adf-builder";
import client from "./api/client.ts";

try {
  const spaces = await client.spaces.getSpaces();
  const spaceId = spaces.data.results?.[0].id ?? "0";
  const pages = await client.pages.getPages({
    "space-id": [Number(spaceId)],
    "body-format": "atlas_doc_format",
  });
  const document =
    pages.data.results?.[0].body?.atlas_doc_format?.value ?? "{}";
  const adf = DocNodeSchema.parse(JSON.parse(document));
  console.log(JSON.stringify(adf, null, 2));
} catch (e) {
  if (e instanceof ZodError) {
    console.error(prettifyError(e));
  } else {
    console.error(e);
  }
}

function truncateHeaders(header: string) {
  return header
    .split("\n")
    .filter(Boolean)
    .map((line) => line.substring(0, Math.min(80, line.length)))
    .join("\n");
}
