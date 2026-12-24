export const sourceForgeRoot = new URL("https://sourceforge.net/projects/blissos-x86/files/");

export function fileUrl(path: string) {
  return new URL(path.split("/").map(encodeURIComponent).join("/"), sourceForgeRoot);
}

export function downloadUrl(path: string) {
  return fileUrl(path).href + "/download";
}
