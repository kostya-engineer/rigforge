import type { NextConfig } from "next";

const staticHosting = process.env.RIGFORGE_STATIC === "1";

const config: NextConfig = {
  ...(staticHosting && { output: "export", trailingSlash: true, images: { unoptimized: true } }),
  basePath: process.env.NEXT_PUBLIC_RIGFORGE_BASE_PATH ?? "",
  devIndicators: false,
};

export default config;
