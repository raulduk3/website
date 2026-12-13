/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/d", destination: "/d.sh" },
      {
        source: "/how-i-work-with-ai",
        destination: "/how-i-work-with-ai.html",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/d.sh",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
};

export default nextConfig;
