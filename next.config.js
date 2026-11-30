/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Permite exportar a archivos estáticos autónomos para despliegue universal
  output: 'export',
};

module.exports = nextConfig;
