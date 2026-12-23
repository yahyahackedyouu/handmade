// Attest a work in the deployed HandmadeRegistry.
// Usage:
//   npx hardhat run scripts/attest.js --network baseSepolia -- <file> <title> <medium> <statement>
// The content hash is sha256 of the exact file bytes (same as the website's Studio).
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const hre = require("hardhat");

async function main() {
  const args = process.argv.slice(2);
  const sep = args.indexOf("--");
  const rest = sep >= 0 ? args.slice(sep + 1) : args;
  const file = process.env.ATTEST_FILE || rest[0];
  const title = process.env.ATTEST_TITLE || rest[1];
  const medium = process.env.ATTEST_MEDIUM || rest[2];
  const statement = process.env.ATTEST_STATEMENT || rest[3];
  if (!file || !title || !medium || !statement) {
    throw new Error("Set ATTEST_FILE, ATTEST_TITLE, ATTEST_MEDIUM, ATTEST_STATEMENT environment variables.");
  }
  const network = hre.network.name;
  const deploymentPath = path.join(__dirname, "..", "deployments", `${network}.json`);
  if (!fs.existsSync(deploymentPath)) throw new Error(`No deployment file at ${deploymentPath}`);
  const deployment = JSON.parse(fs.readFileSync(deploymentPath, "utf8"));
  const bytes = fs.readFileSync(file);
  const contentHash = "0x" + crypto.createHash("sha256").update(bytes).digest("hex");

  const [signer] = await hre.ethers.getSigners();
  const registry = await hre.ethers.getContractAt("HandmadeRegistry", deployment.registry.address, signer);
  console.log(`Registry: ${deployment.registry.address}`);
  console.log(`Content hash (sha256 of file bytes): ${contentHash}`);
  const tx = await registry.attest(contentHash, title, medium, statement);
  console.log(`Attest tx: ${tx.hash}`);
  const receipt = await tx.wait();
  console.log(`Mined in block ${receipt.blockNumber}, gas ${receipt.gasUsed.toString()}`);
  const total = await registry.totalEntries();
  console.log(`Total entries: ${total.toString()}`);
  const entry = await registry.getEntry(total);
  console.log(JSON.stringify({
    id: total.toString(),
    creator: entry.creator,
    timestamp: Number(entry.timestamp),
    contentHash: entry.contentHash,
    title: entry.title,
    medium: entry.medium,
    statement: entry.statement,
    txHash: tx.hash,
    file: path.relative(path.join(__dirname, ".."), path.resolve(file)),
  }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
