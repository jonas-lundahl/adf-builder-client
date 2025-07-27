import axios from "axios";

const CONFLUENCE_URL = "https://lodellica.atlassian.net";
const CONFLUENCE_CONTEXT_PATH = "/wiki/api/v2";

const authorization = Buffer.from(
  `${process.env.ATLASSIAN_EMAIL}:${process.env.ATLASSIAN_TOKEN}`,
).toString("base64");

const client = axios.create({
  baseURL: `${CONFLUENCE_URL}${CONFLUENCE_CONTEXT_PATH}`,
  headers: {
    Authorization: `Basic ${authorization}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default client;
