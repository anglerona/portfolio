/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack(config) {
      // Grab the existing rule that handles SVG imports
      const fileLoaderRule = config.module.rules.find((rule) =>
        rule.test?.test?.(".svg")
      );
  
      config.module.rules.push(
        // Reapply the existing rule, but only for svg imports ending in ?url
        {
          ...fileLoaderRule,
          test: /\.svg$/i,
          resourceQuery: /url/, // *.svg?url
        },
        // Convert all other *.svg imports to React components
        {
          test: /\.svg$/i,
          issuer: fileLoaderRule.issuer,
          resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] }, // exclude if *.svg?url
          use: {
            loader: "@svgr/webpack",
            options: {
              svgoConfig: {
                plugins: [
                  {
                    name: "preset-default",
                    params: {
                      overrides: {
                        removeViewBox: false,
                      },
                    },
                  },
                ],
              },
            },
          },
        }
      );
  
      // Modify the file loader rule to ignore *.svg, since we have it handled now.
      fileLoaderRule.exclude = /\.svg$/i;
  
      return config;
    },
    // /dev was renamed to /code in the Simple mode redesign.
    async redirects() {
      return [{ source: "/dev", destination: "/code", permanent: true }];
    },
    images: {
        // Keep resized copies for 31 days instead of making them again after a minute.
        // When swapping a picture, give the new file a new name so the old copy isn't shown.
        minimumCacheTTL: 60 * 60 * 24 * 31,
        domains: [
          "api.microlink.io", // Microlink Image Preview
        ],
    },
  };
  
  export default nextConfig;
  