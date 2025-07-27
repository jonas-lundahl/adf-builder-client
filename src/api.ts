import client from "./axios.ts";

export function getSpaces() {
  return client.get(`/spaces`);
}
