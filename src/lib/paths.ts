const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  if (!publicBasePath || !path.startsWith("/") || path.startsWith("//")) return path;
  return `${publicBasePath}${path}`;
}
