/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['pdf-parse', 'onnxruntime-node', '@xenova/transformers'],
  },
};

export default nextConfig;
