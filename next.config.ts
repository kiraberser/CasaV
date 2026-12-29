import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Temporal: todo el sitio manda a la página de Disensa.
  // Para volver a mostrar este sitio, borrar esta función redirects().
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://disensa.mycasavazquez.com",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mycasavazquez.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
