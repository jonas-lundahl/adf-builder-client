import { getSpaces } from "./api.ts";
import { isAxiosError } from "axios";
import { prettifyError, ZodError } from "zod";

try {
  const response = await getSpaces();
  console.log(response);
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
    console.error(JSON.stringify(e));
  }
}

function truncateHeaders(header: string) {
  return header
    .split("\n")
    .filter(Boolean)
    .map((line) => line.substring(0, Math.min(80, line.length)))
    .join("\n");
}
