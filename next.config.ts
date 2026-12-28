import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // Old category pages, replaced by tags
  redirects: async () => [
    {
      source: "/blog/category/devlog/:sub*",
      destination: "/blog/tag/devlog",
      permanent: true,
    },
    {
      source: "/blog/category/:category/:sub",
      destination: "/blog/tag/:sub",
      permanent: true,
    },
    {
      source: "/blog/category/:category",
      destination: "/blog/all",
      permanent: true,
    },
  ],
  images: {
    domains: ["res.cloudinary.com", "i.imgur.com", "images.unsplash.com"],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 604800,
  },
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});

export default withMDX(nextConfig);
