// Fetches real market metrics for HANDMADE from public APIs. Never fabricates values.
// Pre-launch: outputs honest zeros. Live: reads DexScreener + Blockscout using token address from site/js/config.js
// Usage: node scripts/market-metrics.js [--token 0x...] [--out data/market-metrics.json]
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const args = process.argv.slice(2);
function arg(name) { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; }
const outPath = path.resolve(ROOT, arg("--out") || "data/market-metrics.json");

function readConfig() {
  const p = path.join(ROOT, "site", "js", "config.js");
  const s = fs.readFileSync(p, "utf8");
  const launchStatus = (s.match(/launchStatus:\s*"([^"]+)"/) || [])[1] || "PRE-LAUNCH";
  const tokenBlock = s.slice(s.indexOf("token: {"), s.indexOf("deployments: {"));
  const address = (tokenBlock.match(/address:\s*(null|"([^"]+)")/) || [])[2] || null;
  return { launchStatus, tokenAddress: address };
}

async function main() {
  const cfg = readConfig();
  const tokenAddress = arg("--token") || process.env.TOKEN_ADDRESS || cfg.tokenAddress;
  const now = new Date().toISOString();
  const report = {
    project: "HANDMADE", fetchedAt: now, launchStatus: cfg.launchStatus, tokenAddress: tokenAddress || null,
    mainnetLive: Boolean(tokenAddress && cfg.launchStatus === "LIVE"),
    sources: ["https://api.dexscreener.com/latest/dex/tokens/{address}", "https://base.blockscout.com/api/v2/tokens/{address}"],
    metrics: { mcapUsd: 0, fdvUsd: 0, priceUsd: null, liquidityUsd: 0, volume24hUsd: 0, holders: 0, pairs: 0 },
    notes: [],
  };
  if (!report.mainnetLive) {
    report.notes.push("PRE-LAUNCH: no mainnet token exists. Market cap, FDV, liquidity, 24h volume and holders are genuinely zero. Not a quote or an estimate.");
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
    console.log(JSON.stringify({ fetchedAt: now, status: "PRE-LAUNCH", tokenAddress: null, mcapUsd: 0, fdvUsd: 0, liquidityUsd: 0, volume24hUsd: 0, holders: 0 }, null, 2));
    return;
  }
  try {
    const dres = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${tokenAddress}`);
    if (!dres.ok) throw new Error("DexScreener HTTP " + dres.status);
    const dj = await dres.json();
    const pairs = (dj.pairs || []).filter((p) => p.chainId === "base");
    pairs.sort((a, b) => Number((b.liquidity && b.liquidity.usd) || 0) - Number((a.liquidity && a.liquidity.usd) || 0));
    if (!pairs.length) throw new Error("No Base pairs returned for token");
    const p = pairs[0];
    report.metrics = {
      mcapUsd: p.marketCap != null ? Number(p.marketCap) : null,
      fdvUsd: p.fdv != null ? Number(p.fdv) : null,
      priceUsd: p.priceUsd != null ? Number(p.priceUsd) : null,
      priceChange24hPct: p.priceChange && p.priceChange.h24 != null ? Number(p.priceChange.h24) : null,
      liquidityUsd: p.liquidity && p.liquidity.usd != null ? Number(p.liquidity.usd) : null,
      volume24hUsd: p.volume && p.volume.h24 != null ? Number(p.volume.h24) : null,
      txns24h: p.txns && p.txns.h24 ? p.txns.h24 : null,
      pairAddress: p.pairAddress || null,
      dexId: p.dexId || null,
      url: p.url || null,
      pairCreatedAt: p.pairCreatedAt || null,
      pairs: pairs.length,
    };
    try {
      const hres = await fetch(`https://base.blockscout.com/api/v2/tokens/${tokenAddress}`);
      if (hres.ok) { const hj = await hres.json(); report.metrics.holders = hj.holders != null ? Number(hj.holders) : null; report.metrics.holdersSource = "Blockscout v2 token endpoint (addresses; may include contracts/dust)"; }
      else { report.notes.push("Blockscout holders unavailable: HTTP " + hres.status); }
    } catch (e) { report.notes.push("Blockscout holders error: " + e.message); }
    report.metrics.holders = report.metrics.holders ?? 0;
    report.notes.push("Snapshot only. Market cap and liquidity move continuously and can be manipulated in thin pools; cross-check on-chain before making decisions.");
  } catch (e) {
    report.error = e.message;
    report.notes.push("Fetch failed. Values left at 0/null; do not interpret as real zeros while live. Check APIs.");
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
}
main().catch((e) => { console.error(e); process.exit(1); });
