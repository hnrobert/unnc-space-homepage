/**
 * Resolve a path inside the public dir (`/images/x.jpg`) to a URL that honours
 * app.baseURL — the only safe way to reference public assets from custom
 * components. A hand-written root-relative `/images/...` 404s under the GitHub
 * Pages project subpath; the layer's own components do exactly this internally.
 */
export function usePublicAsset() {
  const base = useRuntimeConfig().app.baseURL || "/";
  const prefix = base.endsWith("/") ? base : `${base}/`;
  return (path: string): string => prefix + path.replace(/^\/+/, "");
}
