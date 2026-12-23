/*
 * HANDMADE public configuration.
 * IMPORTANT: tokenAddress stays null until a real, human-signed mainnet launch exists.
 * Never put a placeholder address here and never claim a token is live before it is.
 */
window.HANDMADE_CONFIG = {
  brand: "HANDMADE",
  ticker: "$HANDMADE",
  tagline: "AI can fake perfect. It can't fake handmade.",
  siteUrl: "https://yahyahackedyouu.github.io/handmade/",
  github: "https://github.com/yahyahackedyouu/handmade",
  discussions: "https://github.com/yahyahackedyouu/handmade/discussions",
  launchStatus: "PRE-LAUNCH", // PRE-LAUNCH | LIVE
  previewImage: "assets/og-image.png",
  social: {
    x: null,
    telegram: null,
    discord: null,
    farcaster: null,
  },
  // Mainnet fair-launch token (Base). Remains null until actually launched and verified.
  token: {
    address: null,
    chain: "base",
    chainId: 8453,
    poolAddress: null,
    launchPlatform: "Clanker v5 (planned)",
    dexScreenerUrl: null,
    baseScanUrl: null,
  },
  // Registry + reference token deployments. Base Sepolia = testnet, no monetary value.
  deployments: {
    baseSepolia: {
      chainId: 84532,
      chainName: "Base Sepolia",
      rpcUrl: "https://sepolia.base.org",
      explorer: "https://sepolia.basescan.org",
      tokenAddress: "0x246A44e27e9D0C570af43F3aC3f857f246Ce2fa9",
      registryAddress: "0x7a26aa7F92fE225A27603A13E733189A540A7E30",
      registryDeployBlock: 75423014,
    },
    base: {
      chainId: 8453,
      chainName: "Base",
      rpcUrl: "https://mainnet.base.org",
      explorer: "https://basescan.org",
      registryAddress: null,
      registryDeployBlock: 0,
    },
  },
  // Free aggregate page-view counter (Abacus). No cookies, no personal data. Set enabled=false to disable.
  visitorCounter: {
    enabled: true,
    namespace: "handmade-coin-2026",
    key: "site-views",
  },
  studio: {
    defaultCaption: "made by a person who will answer for it",
    defaultSerialPrefix: "HM",
  },
};
