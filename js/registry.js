/* Reads the HANDMADE Authorship Registry live from chain (no backend). Uses ethers UMD global. */
(function () {
  "use strict";
  const C = window.HANDMADE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const ABI = [
    "function totalEntries() view returns (uint256)",
    "function getEntry(uint256 id) view returns (tuple(address creator, uint64 timestamp, bool revoked, bytes32 contentHash, string title, string medium, string statement))",
    "function verify(bytes32 contentHash) view returns (uint256 id, address creator, uint64 timestamp, bool revoked)",
    "event Attested(uint256 indexed id, address indexed creator, bytes32 indexed contentHash, string title, string medium, string statement)",
    "event Revoked(uint256 indexed id, address indexed creator)",
  ];

  function getCfg() {
    const d = C.deployments || {};
    if (C.launchStatus === "LIVE" && d.base && d.base.registryAddress) return { net: "base", label: "Base mainnet", ...d.base };
    const t = d.baseSepolia || {};
    return { net: "baseSepolia", label: "Base Sepolia testnet", ...t };
  }

  function shortHash(h) { return h ? h.slice(0, 10) + "…" + h.slice(-6) : "—"; }
  function shortAddr(a) { return a ? a.slice(0, 6) + "…" + a.slice(-4) : "—"; }
  function fmtTs(ts) {
    if (!ts) return "—";
    const d = new Date(Number(ts) * 1000);
    return d.toLocaleString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
  }

  let ctxState = null;

  function renderCard(entry, id, txHash, cfg) {
    const revoked = !!entry.revoked;
    const title = HM.escapeHtml(entry.title || "Untitled");
    const medium = HM.escapeHtml(entry.medium || "—");
    const statement = HM.escapeHtml(entry.statement || "");
    const creator = entry.creator || "";
    const hash = entry.contentHash || "";
    const explorerLink = txHash ? `${cfg.explorer}/tx/${txHash}` : `${cfg.explorer}/address/${cfg.registryAddress}`;
    const addrLink = `${cfg.explorer}/address/${creator}`;
    return `<article class="entry-card${revoked ? " revoked" : ""}">
      <div class="entry-top"><span>ENTRY #${HM.escapeHtml(String(id))}${revoked ? " · REVOKED" : ""}</span><span>${fmtTs(entry.timestamp)}</span></div>
      <h3>${title}</h3>
      <span class="entry-medium">${medium}</span>
      <p class="entry-statement">“${statement}”</p>
      <div class="entry-meta">
        <div>CREATOR: <a href="${addrLink}" target="_blank" rel="noopener noreferrer" title="${HM.escapeHtml(creator)}">${shortAddr(creator)}</a></div>
        <div class="entry-hash" title="${HM.escapeHtml(hash)}">SHA-256: ${shortHash(hash)}</div>
        <a class="entry-link" href="${explorerLink}" target="_blank" rel="noopener noreferrer">${txHash ? "View attestation tx ↗" : "View contract ↗"}</a>
      </div>
    </article>`;
  }

  async function loadRegistry(showSpinner) {
    const cfg = getCfg();
    const grid = $("registry-grid");
    const link = $("registry-contract-link");
    const addrText = $("registry-address-text");
    $("registry-net-title").textContent = cfg.label;
    $("registry-meta").textContent = `Contract reads use ${cfg.label} via ${cfg.rpcUrl || "public RPC"}. This page has no backend and no database.`;
    if (!cfg.registryAddress) {
      link.removeAttribute("href");
      addrText.textContent = "not deployed yet";
      $("registry-total-top").textContent = "0";
      grid.innerHTML = `<div class="registry-empty"><h3>No registry deployed yet.</h3><p class="mb-0">The contract address will appear here after testnet deployment. Nothing to see until then — and we won’t fake entries.</p></div>`;
      return;
    }
    const addrUrl = `${cfg.explorer}/address/${cfg.registryAddress}`;
    link.href = addrUrl; addrText.textContent = shortAddr(cfg.registryAddress); addrText.parentElement.href = addrUrl;
    if (showSpinner) grid.innerHTML = `<div class="registry-empty"><h3>Reading the chain…</h3><p class="mb-0">Fetching entries from ${HM.escapeHtml(cfg.label)}.</p></div>`;
    try {
      if (!window.ethers) throw new Error("ethers.js failed to load");
      const provider = new ethers.JsonRpcProvider(cfg.rpcUrl);
      const contract = new ethers.Contract(cfg.registryAddress, ABI, provider);
      const total = Number(await contract.totalEntries());
      $("registry-total-top").textContent = String(total);
      // events → tx map
      const txById = {};
      const revokedIds = new Set();
      try {
        const fromBlock = cfg.registryDeployBlock || 0;
        const events = await contract.queryFilter(contract.filters.Attested(), fromBlock, "latest");
        events.forEach((ev) => { if (ev.args && ev.args.id != null) txById[ev.args.id.toString()] = ev.transactionHash; });
        const revEvents = await contract.queryFilter(contract.filters.Revoked(), fromBlock, "latest");
        revEvents.forEach((ev) => { if (ev.args && ev.args.id != null) revokedIds.add(ev.args.id.toString()); });
      } catch (e) { /* event map is a nice-to-have; entries still render */ }
      if (total === 0) {
        grid.innerHTML = `<div class="registry-empty"><h3>No entries yet.</h3><p class="mb-0">Be the first: open the <a href="studio.html">Studio</a>, stamp your work, and sign the optional testnet pledge.</p></div>`;
        return;
      }
      const entries = await Promise.all(Array.from({ length: total }, (_, i) => contract.getEntry(i + 1)));
      const cards = [];
      for (let i = entries.length - 1; i >= 0; i--) {
        const id = i + 1;
        const e = entries[i];
        const entry = { creator: e.creator ?? e[0], timestamp: e.timestamp ?? e[1], revoked: Boolean(e.revoked ?? e[2]), contentHash: e.contentHash ?? e[3], title: e.title ?? e[4], medium: e.medium ?? e[5], statement: e.statement ?? e[6] };
        if (revokedIds.has(String(id))) entry.revoked = true;
        cards.push(renderCard(entry, id, txById[String(id)], cfg));
      }
      grid.innerHTML = cards.join("");
      ctxState = { cfg, contract };
    } catch (err) {
      console.error(err);
      const msg = (err && (err.shortMessage || err.message)) || String(err);
      grid.innerHTML = `<div class="registry-empty"><h3>The chain didn’t answer.</h3><p>We couldn’t read ${HM.escapeHtml(cfg.label)} just now. This is a connection/RPC problem, not proof that entries are missing. Hit refresh in a moment.</p><p class="tiny muted mb-0">${HM.escapeHtml(msg.slice(0, 200))}</p></div>`;
    }
  }

  async function verifyHash(raw) {
    const out = $("verify-result");
    const cfg = getCfg();
    out.className = "verify-result show";
    if (!cfg.registryAddress) { out.className += " no"; out.textContent = "Registry is not configured yet."; return; }
    const value = (raw || "").trim().toLowerCase();
    if (!/^(0x)?[0-9a-f]{64}$/.test(value)) { out.className += " no"; out.textContent = "That doesn’t look like a SHA-256 hash. It should be 64 hex characters, optionally starting with 0x."; return; }
    const hash = value.startsWith("0x") ? value : "0x" + value;
    out.textContent = "Checking the chain…";
    try {
      if (!ctxState) {
        const provider = new ethers.JsonRpcProvider(cfg.rpcUrl);
        ctxState = { cfg, contract: new ethers.Contract(cfg.registryAddress, ABI, provider) };
      }
      const v = await ctxState.contract.verify(hash);
      const id = Number(v.id ?? v[0]);
      if (!id) { out.className = "verify-result show no"; out.innerHTML = `No entry found for <code>${HM.escapeHtml(hash)}</code>. It has not been attested in this Registry (or was never registered).`; return; }
      const e = await ctxState.contract.getEntry(id);
      const revoked = Boolean(v.revoked ?? v[3]);
      out.className = "verify-result show ok";
      out.innerHTML = `<strong>FOUND — entry #${id}${revoked ? " (REVOKED)" : ""}</strong><br>“${HM.escapeHtml(e.title)}” · ${HM.escapeHtml(e.medium)} · by <a href="${cfg.explorer}/address/${e.creator}" target="_blank" rel="noopener noreferrer">${shortAddr(e.creator)}</a><br>Attested ${fmtTs(e.timestamp)}<br>Pledge: “${HM.escapeHtml(e.statement)}”<br><span class="tiny">This verifies a wallet signed this pledge for this hash. It does not prove authorship or that no AI was used.</span>`;
    } catch (err) {
      out.className = "verify-result show no";
      out.textContent = "Verification failed: " + String((err && (err.shortMessage || err.message)) || err).slice(0, 180);
    }
  }

  function init() {
    const cfg = getCfg();
    // Pre-fill explorer links before load
    if (cfg.registryAddress) {
      const href = `${cfg.explorer}/address/${cfg.registryAddress}`;
      $("registry-contract-link").href = href;
      $("registry-address-text").textContent = shortAddr(cfg.registryAddress);
      $("registry-address-text").parentElement.href = href;
    }
    $("registry-refresh").addEventListener("click", () => { ctxState = null; loadRegistry(true); HM.toast("Refreshing from chain…"); });
    $("verify-form").addEventListener("submit", (e) => { e.preventDefault(); verifyHash($("verify-hash").value); });
    const params = new URLSearchParams(location.search);
    if (params.get("hash")) { $("verify-hash").value = params.get("hash"); }
    loadRegistry(true).then(() => { if (params.get("hash")) verifyHash(params.get("hash")); });
  }
  document.addEventListener("DOMContentLoaded", init);
})();
