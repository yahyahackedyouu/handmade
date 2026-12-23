/* Shared helpers for HANDMADE pages. No tracking, no cookies. */
(function () {
  "use strict";
  const C = window.HANDMADE_CONFIG || {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function toast(message) {
    let el = $("#hm-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "hm-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  async function copyText(text, okMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      toast(okMessage || "Copied.");
      return true;
    } catch (err) {
      toast("Copy failed. Select and copy manually.");
      return false;
    }
  }

  function fmtUsd(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
    const n = Number(value);
    if (n === 0) return "$0";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (n >= 1) return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
    return "$" + n.toLocaleString("en-US", { maximumSignificantDigits: 4 });
  }
  function fmtNum(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
    return Number(value).toLocaleString("en-US");
  }
  function fmtDate(ts) {
    if (!ts) return "—";
    const d = new Date(Number(ts) * 1000);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }
  function shortAddr(addr) {
    if (!addr) return "—";
    return addr.slice(0, 6) + "…" + addr.slice(-4);
  }
  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function initNav() {
    const toggle = $("#nav-toggle");
    const nav = $("#site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    $$(".nav a").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (href === path || (path === "" && href === "index.html")) a.setAttribute("aria-current", "page");
    });
  }

  function initVisitorCounter() {
    const cfg = C.visitorCounter;
    if (!cfg || !cfg.enabled) return;
    const els = $$("[data-visitor-count]");
    if (!els.length) return;
    const url = `https://abacus.jasoncameron.dev/hit/${encodeURIComponent(cfg.namespace)}/${encodeURIComponent(cfg.key)}`;
    fetch(url, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("counter " + r.status))))
      .then((data) => {
        const n = Number(data.value ?? data.count ?? data.hits);
        if (!Number.isFinite(n)) throw new Error("bad counter payload");
        els.forEach((el) => { el.textContent = n.toLocaleString("en-US") + " page views counted since 23 Dec 2026 (aggregate, no cookies)"; });
      })
      .catch(() => { els.forEach((el) => { el.textContent = "Page-view counter unavailable right now."; }); });
  }

  function initCopyButtons() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-copy-msg") || "Copied."));
    });
    $$("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.getAttribute("data-copy-target"));
        if (target) copyText(target.textContent.trim(), btn.getAttribute("data-copy-msg") || "Copied.");
      });
    });
  }

  function initShareButtons() {
    const shareText = "AI can fake perfect. It can't fake handmade. A fair-launch culture coin for people who still make things. #HANDMADE";
    const url = C.siteUrl || location.href;
    $$("[data-share-x]").forEach((a) => {
      a.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText) + "&url=" + encodeURIComponent(url);
      a.target = "_blank"; a.rel = "noopener noreferrer";
    });
    $$("[data-share-farcaster]").forEach((a) => {
      a.href = "https://warpcast.com/~/compose?text=" + encodeURIComponent(shareText + " " + url);
      a.target = "_blank"; a.rel = "noopener noreferrer";
    });
    $$("[data-share-native]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (navigator.share) {
          try { await navigator.share({ title: "HANDMADE", text: shareText, url }); } catch (e) { /* user cancelled */ }
        } else {
          copyText(shareText + " " + url, "Share text + link copied.");
        }
      });
    });
  }

  function initFooterYear() {
    $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav(); initVisitorCounter(); initCopyButtons(); initShareButtons(); initFooterYear();
  });

  window.HM = { $, $$, toast, copyText, fmtUsd, fmtNum, fmtDate, shortAddr, escapeHtml };
})();
