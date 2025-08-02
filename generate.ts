import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateApi } from "swagger-typescript-api";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const api = await generateApi({
  url: "https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json",
  output: path.resolve(__dirname, "./src/api"),

  authorizationToken: Buffer.from(
    `${process.env.ATLASSIAN_EMAIL}:${process.env.ATLASSIAN_TOKEN}`,
  ).toString("base64"),
});

console.log(JSON.stringify(api, null, 2));
