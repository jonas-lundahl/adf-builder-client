import { ConfluenceAPI } from "./confluence.ts";

const authorization = Buffer.from(
  `${process.env.ATLASSIAN_EMAIL}:${process.env.ATLASSIAN_TOKEN}`,
).toString("base64");

const client = new ConfluenceAPI<string>({
  baseUrl: `${process.env.CONFLUENCE_URL}${process.env.CONFLUENCE_CONTEXT_PATH}`,
  securityWorker: (securityData) => {
    if (!securityData) return {};
    return {
      headers: {
        Authorization: securityData,
      },
    };
  },
  baseApiParams: {
    secure: true,
  },
});

client.setSecurityData(`Basic ${authorization}`);

export default client;
