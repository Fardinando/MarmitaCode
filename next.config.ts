import type { NextConfig } from "next";

// Sites de clientes publicados como páginas estáticas em /public/<pasta>/index.html.
const clientSites = ["MCbraww"];

const nextConfig: NextConfig = {
  async rewrites() {
    return clientSites.flatMap((site) => [
      { source: `/${site}`, destination: `/${site}/index.html` },
      { source: `/${site.toLowerCase()}`, destination: `/${site}/index.html` },
    ]);
  },
};

export default nextConfig;
