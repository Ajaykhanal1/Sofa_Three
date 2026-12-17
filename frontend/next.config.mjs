const backendUrl = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    // The admin panel talks to Laravel through this proxy so the browser never
    // needs a cross-origin request (and the Laravel CORS config stays simple).
    return [{ source: "/api-proxy/:path*", destination: `${backendUrl}/api/:path*` }];
  },
};

export default nextConfig;
