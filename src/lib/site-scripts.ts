export const analyticsId = "ece62611-a982-4213-81bb-c948446d9eba";
export const publisher = "ca-pub-7639560510014441";

export function shouldLoadSiteScripts(production: boolean, origin: string) {
  return production && (origin === "https://blissos.org" || origin === "https://www.blissos.org");
}
