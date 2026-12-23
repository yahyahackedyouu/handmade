// Submits the exact Hardhat standard JSON input to Base Sepolia Blockscout for verification.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const deployment = JSON.parse(fs.readFileSync(path.join(ROOT, "deployments", "baseSepolia.json"), "utf8"));
const buildDir = path.join(ROOT, "artifacts", "build-info");
const buildFile = fs.readdirSync(buildDir).filter((f) => f.endsWith(".json"))[0];
const build = JSON.parse(fs.readFileSync(path.join(buildDir, buildFile), "utf8"));
const compilerVersion = "v" + build.solcLongVersion;
const standardInput = JSON.stringify(build.input);
fs.writeFileSync(path.join(ROOT, "deployments", "standard-input.json"), standardInput);
console.log("Compiler:", compilerVersion, "| build:", buildFile, "| standard input bytes:", standardInput.length);

const targets = [
  { name: "contracts/HandmadeRegistry.sol:HandmadeRegistry", address: deployment.registry.address },
  { name: "contracts/HandmadeToken.sol:HandmadeToken", address: deployment.token.address },
];

async function verify(target) {
  const form = new FormData();
  form.append("compiler_version", compilerVersion);
  form.append("contract_name", target.name);
  form.append("autodetect_constructor_args", "true");
  form.append("license_type", "mit");
  form.append("files[0]", new Blob([standardInput], { type: "application/json" }), "standard-input.json");
  const url = `https://base-sepolia.blockscout.com/api/v2/smart-contracts/${target.address}/verification/via/standard-input`;
  const res = await fetch(url, { method: "POST", body: form });
  const text = await res.text();
  console.log(`\n[${target.name}] HTTP ${res.status}\n${text.slice(0, 600)}`);
}

async function status(target) {
  const res = await fetch(`https://base-sepolia.blockscout.com/api/v2/smart-contracts/${target.address}`);
  if (!res.ok) return console.log("status HTTP", res.status);
  const j = await res.json();
  console.log(target.name, "=> is_verified:", j.is_verified, "| name:", j.name, "| compiler:", j.compiler_version);
}

(async () => {
  for (const t of targets) await verify(t);
  console.log("\nWaiting 12s before checking verification status...");
  await new Promise((r) => setTimeout(r, 12000));
  for (const t of targets) await status(t);
})().catch((e) => { console.error(e); process.exit(1); });
