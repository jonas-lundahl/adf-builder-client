import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateApi } from "swagger-typescript-api";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const api = await generateApi({
  url: "https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json",
  output: path.resolve(__dirname, "./src/api"),
  generateResponses: true,
  generateUnionEnums: true,
  apiClassName: "ConfluenceAPI",
  typePrefix: "API",
  fileName: "confluence",
});

console.log(api.configuration.config);
