export function publicAsset(path: string) {
  return `${process.env.NEXT_PUBLIC_RIGFORGE_BASE_PATH ?? ""}${path}`;
}
