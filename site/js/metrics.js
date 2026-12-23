/* Real market metrics. Pre-launch: shows honest zeros. Live: reads DexScreener + Blockscout public APIs.
   Never fabricates numbers. If an API fails, shows "unavailable" rather than guessing. */
(function () {
  "use strict";
  const C = window.HANDMADE_CONFIG || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function setField(root, name, value, sub) {
    $$(`[data-metric="${name}"]`, root).forEach((el) => { el.textContent = value; });
    if (sub !== undefined) $$(`[data-metric-sub="${name}"]`, root).forEach((el) => { el.textContent = sub; });
  }

  function renderPreLaunch(panel) {
    panel.dataset.state = "prelaunch";
    const pill = $(".live-pill", panel);
    if (pill) { pill.className = "live-pill pre"; pill.textContent = "PRE-LAUNCH · NOT LIVE"; }
    setField(panel, "mcap", "$0", "no token exists yet");
    setField(panel, "fdv", "$0", "no token exists yet");
    setField(panel, "price", "—", "not trading");
    setField(panel, "liquidity", "$0", "no pool yet");
    setField(panel, "volume", "$0", "no trades yet");
    setField(panel, "holders", "0", "no holders yet");
    setField(panel, "updated", "Not live", "checked " + new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC");
    const empty = $(".metrics-empty", panel);
    if (empty) empty.hidden = false;
    const note = $(".metrics-note", panel);
    if (note) note.textContent = "Real status as of page load: HANDMADE has not launched on Base mainnet. Market cap, FDV, liquidity, volume and holder count are genuinely zero. The numbers will populate automatically from public APIs only after a verified mainnet token exists and its address is added to config.js.";
  }

  async function renderError(panel, msg) {
    const pill = $(".live-pill", panel);
    if (pill) { pill.className = "live-pill pre"; pill.textContent = "DATA UNAVAILABLE"; }
    setField(panel, "updated", "Unavailable", msg || "public API error");
  }

  async function renderLive(panel, tokenAddress) {
    panel.dataset.state = "loading";
    const pill = $(".live-pill", panel);
    if (pill) { pill.className = "live-pill live"; pill.textContent = "LIVE · FETCHING DATA"; }
    try {
      const [dexRes, holderRes] = await Promise.allSettled([
        fetch(`https://api.dexscreener.com/latest/dex/tokens/${encodeURIComponent(tokenAddress)}`, { cache: "no-store" }).then((r) => r.ok ? r.json() : Promise.reject(new Error("DexScreener HTTP " + r.status))),
        fetch(`https://base.blockscout.com/api/v2/tokens/${encodeURIComponent(tokenAddress)}`, { cache: "no-store" }).then((r) => r.ok ? r.json() : Promise.reject(new Error("Blockscout HTTP " + r.status))),
      ]);
      if (dexRes.status !== "fulfilled" || !Array.isArray(dexRes.value.pairs) || !dexRes.value.pairs.length) {
        throw new Error("No DEX pair data found yet.");
      }
      const pairs = dexRes.value.pairs.filter((p) => p.chainId === "base" || !p.chainId);
      pairs.sort((a, b) => Number((b.liquidity && b.liquidity.usd) || 0) - Number((a.liquidity && a.liquidity.usd) || 0));
      const p = pairs[0] || dexRes.value.pairs[0];
      const holders = holderRes.status === "fulfilled" && holderRes.value && holderRes.value.holders ? Number(holderRes.value.holders) : null;
      setField(panel, "mcap", HM.fmtUsd(p.marketCap ?? p.fdv), p.marketCap != null ? "circulating supply × price (DexScreener)" : "not reported; FDV shown");
      setField(panel, "fdv", HM.fmtUsd(p.fdv), "fully diluted valuation");
      setField(panel, "price", p.priceUsd ? "$" + Number(p.priceUsd).toLocaleString("en-US", { maximumSignificantDigits: 5 }) : "—", (p.priceChange && p.priceChange.h24 != null ? (Number(p.priceChange.h24) >= 0 ? "+" : "") + Number(p.priceChange.h24).toFixed(2) + "% 24h" : "—"));
      setField(panel, "liquidity", HM.fmtUsd(p.liquidity && p.liquidity.usd), (p.dexId || "DEX") + " pool");
      setField(panel, "volume", HM.fmtUsd(p.volume && p.volume.h24), "24h volume");
      setField(panel, "holders", holders == null ? "—" : HM.fmtNum(holders), holders == null ? "holder API unavailable" : "wallet addresses (Blockscout)");
      setField(panel, "updated", new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) + " local", "DexScreener + Blockscout · refreshes on load");
      if (pill) { pill.className = "live-pill live"; pill.textContent = "LIVE · BASE"; }
      const empty = $(".metrics-empty", panel);
      if (empty) { empty.hidden = false; empty.innerHTML = `Token: <code>${HM.escapeHtml(tokenAddress)}</code> · Pair: <a href="${HM.escapeHtml(p.url || "#")}" target="_blank" rel="noopener noreferrer">view on DexScreener</a> · <a href="https://basescan.org/token/${HM.escapeHtml(tokenAddress)}" target="_blank" rel="noopener noreferrer">Basescan</a>`; }
      window.HM_METRICS = { fetchedAt: new Date().toISOString(), tokenAddress, pair: p, holders };
    } catch (err) {
      await renderError(panel, String(err.message || err));
      const empty = $(".metrics-empty", panel);
      if (empty) { empty.hidden = false; empty.textContent = "The token address is configured but live data could not be loaded from public APIs. This is a data outage, not a zero. Try again shortly."; }
    }
  }

  async function init() {
    const panels = $$("[data-metrics-panel]");
    if (!panels.length) return;
    const tokenAddress = C.token && C.token.address;
    panels.forEach((panel) => {
      if (tokenAddress) renderLive(panel, tokenAddress); else renderPreLaunch(panel);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
