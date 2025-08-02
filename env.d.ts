declare namespace NodeJS {
  interface ProcessEnv {
    ATLASSIAN_EMAIL: string;
    ATLASSIAN_TOKEN: string;
    CONFLUENCE_URL: string;
    CONFLUENCE_CONTEXT_PATH: string;
  }
}
