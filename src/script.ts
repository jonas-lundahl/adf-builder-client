import { getPages, getSpaces } from "./api.ts";
import { isAxiosError } from "axios";
import { prettifyError, ZodError } from "zod";
import { DocNodeSchema } from "@jonas-lundahl/adf-builder";

try {
  console.log(await getSpaces());
  console.log(await getPages());

  const page = await getPages("33208");
  const doc = DocNodeSchema.parse(
    JSON.parse(page?.body?.atlas_doc_format?.value),
  );
  console.log(JSON.stringify(doc, null, 2));
} catch (e) {
  if (isAxiosError(e)) {
    console.error(`Axios failed with status ${e.response?.status}\n`);
    console.error("==== Request ====\n");
    console.error(truncateHeaders(e.request._header));
    console.error("==== Response ====\n");
    console.error(JSON.stringify(e.response?.data, null, 2));
  } else if (e instanceof ZodError) {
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
