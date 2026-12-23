// Deploys HANDMADE reference token + Authorship Registry.
// Safe for local and Base Sepolia. Refuses Base mainnet unless ALLOW_MAINNET_DEPLOY=YES is set
// by the human founder after reviewing docs/LAUNCH_RUNBOOK.md.
const fs = require("fs");
const path = require("path");
const hre = require("hardhat");

async function main() {
  const network = hre.network.name;
  if (network === "base" && process.env.ALLOW_MAINNET_DEPLOY !== "YES") {
    throw new Error(
      "Refusing to deploy to Base mainnet without explicit human authorization (ALLOW_MAINNET_DEPLOY=YES). " +
        "See docs/LAUNCH_RUNBOOK.md."
    );
  }

  const [deployer] = await hre.ethers.getSigners();
  const chainId = Number((await hre.ethers.provider.getNetwork()).chainId);
  const recipient = process.env.TOKEN_RECIPIENT || deployer.address;
  if (!hre.ethers.isAddress(recipient)) throw new Error("TOKEN_RECIPIENT is not a valid address");

  console.log(`Network: ${network} (chainId ${chainId})`);
  console.log(`Deployer: ${deployer.address}`);
  console.log(`Token recipient: ${recipient}`);
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log(`Deployer balance: ${hre.ethers.formatEther(balance)} ETH`);

  const Registry = await hre.ethers.getContractFactory("HandmadeRegistry");
  const registry = await Registry.deploy();
  const registryTx = registry.deploymentTransaction();
  await registry.waitForDeployment();
  const registryAddress = await registry.getAddress();
  const registryReceipt = await registryTx.wait();
  console.log(`HandmadeRegistry: ${registryAddress} (tx ${registryTx.hash})`);

  const Token = await hre.ethers.getContractFactory("HandmadeToken");
  const token = await Token.deploy(recipient);
  const tokenTx = token.deploymentTransaction();
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  const tokenReceipt = await tokenTx.wait();
  console.log(`HandmadeToken: ${tokenAddress} (tx ${tokenTx.hash})`);

  const record = {
    network,
    chainId,
    deployer: deployer.address,
    tokenRecipient: recipient,
    token: {
      address: tokenAddress,
      name: await token.name(),
      symbol: await token.symbol(),
      decimals: Number(await token.decimals()),
      totalSupply: (await token.totalSupply()).toString(),
      txHash: tokenTx.hash,
      blockNumber: tokenReceipt.blockNumber,
      gasUsed: tokenReceipt.gasUsed.toString(),
      effectiveGasPriceWei: tokenReceipt.gasPrice ? tokenReceipt.gasPrice.toString() : null,
    },
    registry: {
      address: registryAddress,
      txHash: registryTx.hash,
      blockNumber: registryReceipt.blockNumber,
      gasUsed: registryReceipt.gasUsed.toString(),
      effectiveGasPriceWei: registryReceipt.gasPrice ? registryReceipt.gasPrice.toString() : null,
    },
    deployedAt: new Date().toISOString(),
    note:
      network === "base"
        ? "MAINNET DEPLOYMENT"
        : "Testnet/reference deployment. Testnet tokens have no monetary value. The live Base token is planned via Clanker v5 (or fallback Basepad v2); see docs/TOKENOMICS.md.",
  };

  const outDir = path.join(__dirname, "..", "deployments");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${network}.json`);
  fs.writeFileSync(outFile, JSON.stringify(record, null, 2) + "\n");
  console.log(`Saved ${outFile}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
