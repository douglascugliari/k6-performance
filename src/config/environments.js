const environments = {
    production: {
        baseUrl: "https://serverest.dev",
        timeout: "30s",
    },
};

export const getEnv = () => {
    const env = __ENV.ENVIRONMENT || "production";
    if (!environments[env]) throw new Error(`Environment "${env}" not found`);
    return environments[env];
};