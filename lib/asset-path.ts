/** public 파일은 Next Link와 달리 basePath가 자동 적용되지 않습니다. */
export function assetPath(path: string): string {
  return path.startsWith("/") && !path.startsWith("//")
    ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`
    : path;
}
