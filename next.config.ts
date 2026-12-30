import type { NextConfig } from "next";

// The prototype has no server: every page is built as a static file.
const nextConfig: NextConfig = { output: "export" };

export default nextConfig;
