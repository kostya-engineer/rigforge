import type { NextConfig } from "next";

const staticHosting = process.env.RIGFORGE_STATIC === "1";

const config: NextConfig = {
  ...(staticHosting && { output: "export", trailingSlash: true, images: { unoptimized: true } }),
  devIndicators: false,
};

export default config;
