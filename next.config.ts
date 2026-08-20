import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    poweredByHeader: false,
    // enable this if you need to debug production builds - dont forget to disable it again when you are done!
    // productionBrowserSourceMaps: true,
    reactStrictMode: true,
    reactCompiler: true,
    typedRoutes: false,
    cacheComponents: true,
    partialPrefetching: true,
    experimental: {
        typedEnv: true,
        inlineCss: true,
        useCache: true,
        webVitalsAttribution: ["FCP", "LCP", "CLS", "TTFB", "INP"],
    },
    logging: {
        browserToTerminal: true,
    },
};

export default nextConfig;
