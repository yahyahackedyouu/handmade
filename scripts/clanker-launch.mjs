#!/usr/bin/env node
/*
 * HANDMADE — Clanker v5 launch preparation (Base mainnet).
 *
 * DEFAULT = DRY RUN. Builds the exact unsigned Clanker v5 launch transaction via the official SDK
 * against live Base state and prints every public parameter. Sends nothing, needs no private key.
 *
 *   node scripts/clanker-launch.mjs
 *
 * To broadcast (HUMAN FOUNDER ONLY, after reading docs/LAUNCH_RUNBOOK.md and meeting the gates):
 *   DEPLOYER_PRIVATE_KEY=0x... BOUNTY_SAFE_ADDRESS=0x... CONFIRM_MAINNET_LAUNCH=YES \
 *     node scripts/clanker-launch.mjs --send
 *
 * The AI operator must never run --send. The testnet-only key must never be used here.
 */
import { Clanker } from "clanker-sdk/v5";
import { createPublicClient, createWalletClient, http, formatEther } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { base } from "viem/chains";
import fs from "fs";
import path from "path";
import "dotenv/config";

const TESTNET_ONLY_ADDRESS = "0x60e4c4abfbf42cf6a04c82eda1f82b6170d40938";
const BURN_PLACEHOLDER = "0x000000000000000000000000000000000000dEaD";
const SITE = "https://yahyahackedyouu.github.io/handmade";
const GITHUB = "https://github.com/yahyahackedyouu/handmade";
const SEND = process.argv.includes("--send");
const RPC = process.env.BASE_RPC_URL || "https://mainnet.base.org";

function fail(msg) { console.error("ABORT:", msg); process.exit(1); }

if (SEND) {
  if (process.env.CONFIRM_MAINNET_LAUNCH !== "YES") fail("--send requires CONFIRM_MAINNET_LAUNCH=YES");
  if (!process.env.DEPLOYER_PRIVATE_KEY) fail("--send requires DEPLOYER_PRIVATE_KEY for a fresh human-controlled mainnet wallet");
  if (!process.env.BOUNTY_SAFE_ADDRESS) fail("--send requires BOUNTY_SAFE_ADDRESS (a contract Safe, not an EOA placeholder)");
}

let safe = process.env.BOUNTY_SAFE_ADDRESS;
let usingPlaceholder = false;
if (!safe) { safe = BURN_PLACEHOLDER; usingPlaceholder = true; }
if (!/^0x[0-9a-fA-F]{40}$/.test(safe)) fail("BOUNTY_SAFE_ADDRESS is not a valid 20-byte address");
if (safe.toLowerCase() === TESTNET_ONLY_ADDRESS) fail("Refusing to use the testnet-only deployer address as treasury");
if (safe.toLowerCase() === "0x0000000000000000000000000000000000000000") fail("Treasury cannot be the zero address");

const publicClient = createPublicClient({ chain: base, transport: http(RPC) });

let account = null;
let caller;
if (SEND) {
  account = privateKeyToAccount(process.env.DEPLOYER_PRIVATE_KEY);
  if (account.address.toLowerCase() === TESTNET_ONLY_ADDRESS) fail("Refusing to sign a mainnet launch with the testnet-only key");
  caller = account.address;
  const code = await publicClient.getCode({ address: safe });
  if (!code || code === "0x") fail("BOUNTY_SAFE_ADDRESS has no contract code on Base; deploy the Safe first");
  if (code.length <= 4) fail("BOUNTY_SAFE_ADDRESS code is suspiciously small");
} else {
  // Pure dry-run uses a public caller address (no key) to build the unsigned transaction.
  caller = (process.env.DRY_RUN_CALLER || "0x000000000000000000000000000000000000dEaD");
  usingPlaceholder = !process.env.BOUNTY_SAFE_ADDRESS;
  if (usingPlaceholder) console.warn("DRY RUN: BOUNTY_SAFE_ADDRESS not set — using 0x…dEaD as a placeholder. The resulting tx is NOT valid for a real launch.\n");
}

const token = {
  chainId: 8453,
  name: "HANDMADE",
  symbol: "HANDMADE",
  image: `${SITE}/assets/brand/handmade-token-1024.png`,
  contractURI: `${SITE}/launch.html`,
  metadataEditable: false,
  antiSnipeEnabled: true,
  buyFee: 1,
  sellFee: 1,
  pool: { pairedToken: "WETH" }, // V5 docs: "WETH" means the native ETH pair on Base
  rewards: { recipients: [{ recipient: safe, admin: safe, bps: 10000 }] },
  metadata: {
    description: "AI can fake perfect. It can't fake handmade. Pre-launch page: " + SITE,
    socialMediaUrls: [
      { platform: "website", url: SITE },
      { platform: "github", url: GITHUB },
    ],
    auditUrls: [`${GITHUB}/blob/main/docs/SECURITY.md`],
  },
  context: { interface: "handmade-site", platform: "web" },
  // No devBuy, dividends, burn, integrator, or pre-mine.
};

console.log("=== HANDMADE · CLANKER V5 LAUNCH CONFIG ===");
console.log(JSON.stringify({ mode: SEND ? "SEND" : "DRY-RUN", caller, rewardsRecipient: safe, placeholderTreasury: usingPlaceholder, token }, null, 2));

const clanker = new Clanker({ publicClient, chainId: 8453 });
const unsigned = await clanker.getDeployTransaction(token, { account: caller });
const launchArg = unsigned.args && unsigned.args[0];
const expectedAddress = unsigned.expectedAddress || (unsigned.result && unsigned.result.expectedAddress);
const value = unsigned.value ?? 0n;
console.log("\n=== UNSIGNED TRANSACTION SUMMARY ===");
console.log(JSON.stringify({
  to: unsigned.address,
  functionName: unsigned.functionName,
  valueWei: value.toString(),
  valueEth: formatEther(value),
  expectedTokenAddress: expectedAddress,
  creator: launchArg?.creator,
  quoteToken: launchArg?.quoteToken,
  feeSlots: launchArg?.feeSlots,
  antiSnipeEnabled: launchArg?.antiSnipeEnabled,
  metadataEditable: launchArg?.metadataEditable,
  taxConfiguration: launchArg?.taxConfiguration,
  deadline: launchArg?.deadline?.toString(),
}, (k, v) => (typeof v === "bigint" ? v.toString() : v), 2));

let gasEstimate = null;
try {
  const gas = await publicClient.estimateContractGas({
    account: caller, address: unsigned.address, abi: unsigned.abi, functionName: unsigned.functionName, args: unsigned.args, value,
  });
  const gasPrice = await publicClient.getGasPrice();
  const costWei = gas * gasPrice;
  gasEstimate = { gas: gas.toString(), gasPriceWei: gasPrice.toString(), estimatedCostEth: formatEther(costWei), note: "L1 data + execution estimate at current Base gas price; actual cost varies. Launch has value 0 because there is no dev buy." };
} catch (e) { gasEstimate = { error: (e.shortMessage || e.message || String(e)).slice(0, 240) }; }
console.log("estimatedLaunchGas:", JSON.stringify(gasEstimate, null, 2));

if (!SEND) {
  console.log("\nDRY RUN ONLY. Nothing was signed or sent.");
  if (usingPlaceholder) console.log("Reminder: treasury was a placeholder. Set BOUNTY_SAFE_ADDRESS to the real deployed Safe and re-run before launching.");
  process.exit(0);
}

// ----- HUMAN-ONLY BROADCAST PATH -----
const wallet = createWalletClient({ account, chain: base, transport: http(RPC) });
const liveClanker = new Clanker({ wallet, publicClient });
console.log("\nBroadcasting launch transaction...");
const { txHash, waitForTransaction, error } = await liveClanker.deploy(token, { deadlineSeconds: 900 });
if (error) fail(error.message || String(error));
console.log("Launch tx sent:", txHash);
const result = await waitForTransaction();
if (result.error) fail("Launch transaction may exist but confirmation failed: " + (result.error.message || String(result.error)));
const record = {
  network: "base", chainId: 8453, platform: "Clanker v5", launchTx: txHash,
  tokenAddress: result.address, poolId: result.poolId,
  rewardsRecipient: safe, tokenConfig: token, launchedAt: new Date().toISOString(),
};
const out = path.join(process.cwd(), "deployments", "base.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(record, (k, v) => (typeof v === "bigint" ? v.toString() : v), 2) + "\n");
console.log("LAUNCHED:", result.address, "poolId:", result.poolId);
console.log("Saved", out, "— now update site/js/config.js, deploy the site, and publish the official address everywhere at once.");
