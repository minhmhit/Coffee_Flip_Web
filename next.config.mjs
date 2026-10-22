/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // react-pageflip canvas performs better with single render pass
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
