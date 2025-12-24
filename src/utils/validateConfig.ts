// src/utils/validateConfig.ts
export type AccountSdkConfig = {
  network: string;
  rpcUrl?: string;
};

export function validateConfig(config: AccountSdkConfig): void {
  if (!config) {
    throw new Error("Configuration object is required");
  }

  if (typeof config.network !== "string" || !config.network.trim()) {
    throw new Error("Invalid config: 'network' must be a non-empty string");
  }

  if (config.rpcUrl !== undefined) {
    if (typeof config.rpcUrl !== "string" || !config.rpcUrl.trim()) {
      throw new Error("Invalid config: 'rpcUrl' must be a non-empty string when provided");
    }
  }
}
