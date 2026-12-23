# Deploys the reference token + registry to Base MAINNET only after explicit human approval.
# The AI operator must never run this against Base mainnet.
# Required env: DEPLOYER_PRIVATE_KEY (fresh, hardware-backed or tightly held wallet), TOKEN_RECIPIENT.
# Optional: ALLOW_MAINNET_DEPLOY=YES. Without it the script aborts.
const hre = require("hardhat");

async function main() {
  if (process.env.ALLOW_MAINNET_DEPLOY !== "YES") {
    console.error("BLOCKED: mainnet deployment requires human authorization and ALLOW_MAINNET_DEPLOY=YES.");
    process.exitCode = 2;
    return;
  }
  if (!process.env.DEPLOYER_PRIVATE_KEY) {
    console.error("BLOCKED: set DEPLOYER_PRIVATE_KEY to a fresh wallet funded only with the gas you are willing to spend.");
    process.exitCode = 2;
    return;
  }
  console.log("WARNING: This will spend real Base ETH. Review docs/LAUNCH_RUNBOOK.md and docs/SECURITY.md first.");
  console.log("For the planned fair launch, the human founder should normally launch through Clanker v5 or Basepad v2");
  console.log("instead of deploying HandmadeToken directly, so liquidity is locked and no seed capital is required.");
  console.log("This guarded script exists only for a deliberate direct-deploy contingency.");
  // Delegate to deploy.js after printing warnings; it will re-check ALLOW_MAINNET_DEPLOY.
  require("./deploy.js");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
