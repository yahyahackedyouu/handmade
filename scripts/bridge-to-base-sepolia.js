// Bridges testnet ETH from Ethereum Sepolia to Base Sepolia using Base's canonical L1StandardBridge.
// Testnet only. Reads the testnet-only key from .env and never prints it.
const { ethers } = require("ethers");
require("dotenv").config();

const L1_BRIDGE = "0xfd0Bf71F60660E2f608ed56e1659C450eB113120";
const L1_RPC = process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
const L2_RPC = process.env.BASE_SEPOLIA_RPC_URL || "https://sepolia.base.org";
const ABI = ["function depositETH(uint32 _minGasLimit, bytes _extraData) payable"];

async function main() {
  const wallet = new ethers.Wallet(process.env.DEPLOYER_PRIVATE_KEY, new ethers.JsonRpcProvider(L1_RPC));
  const l2 = new ethers.JsonRpcProvider(L2_RPC);
  const amount = ethers.parseEther(process.env.BRIDGE_AMOUNT || "1.5");
  console.log("Testnet address:", wallet.address);
  console.log("L1 balance:", ethers.formatEther(await wallet.provider.getBalance(wallet.address)));
  console.log("L2 balance before:", ethers.formatEther(await l2.getBalance(wallet.address)));
  const bridge = new ethers.Contract(L1_BRIDGE, ABI, wallet);
  const fee = await wallet.provider.getFeeData();
  console.log("L1 fee data:", { gasPrice: fee.gasPrice?.toString(), maxFeePerGas: fee.maxFeePerGas?.toString() });
  const tx = await bridge.depositETH(200000, "0x", { value: amount });
  console.log("Bridge tx:", tx.hash);
  const receipt = await tx.wait();
  console.log("Mined on Sepolia in block", receipt.blockNumber, "gas", receipt.gasUsed.toString());
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const bal = await l2.getBalance(wallet.address);
    console.log(`L2 balance (+${(i + 1) * 3}s):`, ethers.formatEther(bal));
    if (bal > 0n) break;
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
