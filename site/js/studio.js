/* HANDMADE Studio — 100% client-side image stamping + optional Registry signing. No uploads. */
(function () {
  "use strict";
  const C = window.HANDMADE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const INKS = { ink: "#171411", orange: "#ff5c35", blue: "#2b50ff", white: "#fff7ea", yellow: "#ffe45c" };
  const LIGHT_INKS = new Set(["white", "yellow"]);
  const PAPER = "#fbf6ee";
  const YELLOW = "#FFE45C";
  const ORANGE = "#FF5C35";

  const state = {
    mode: "blank", // blank | image
    img: null,
    imgUrl: null,
    file: null,
    origHash: null, // 64 hex chars without 0x
    serial: "HM-UNFILED",
    thumbImg: null,
    registering: false,
  };

  const canvas = $("studio-canvas");
  const ctx = canvas.getContext("2d");

  /* ---------- utilities ---------- */
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function strSeed(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function hex(buffer) { return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join(""); }
  async function sha256Hex(arrayBuffer) { const digest = await crypto.subtle.digest("SHA-256", arrayBuffer); return hex(digest); }
  function byteLength(s) { return new TextEncoder().encode(s).length; }
  function truncateToWidth(c, text, maxWidth) {
    if (c.measureText(text).width <= maxWidth) return text;
    let t = text;
    while (t.length > 1 && c.measureText(t + "…").width > maxWidth) t = t.slice(0, -1);
    return t.trimEnd() + "…";
  }
  function fitFont(c, text, weight, family, startSize, maxWidth, minSize) {
    let size = startSize;
    while (size > (minSize || 12)) {
      c.font = `${weight} ${size}px ${family}`;
      if (c.measureText(text).width <= maxWidth) break;
      size -= 2;
    }
    return size;
  }
  function dateLabel() {
    const d = new Date();
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    return `${String(d.getDate()).padStart(2, "0")} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }
  function currentInk() {
    const el = document.querySelector('input[name="ink"]:checked');
    const key = el ? el.value : "ink";
    return { key, hex: INKS[key] || INKS.ink, light: LIGHT_INKS.has(key) };
  }
  function readControls() {
    return {
      style: $("sel-style").value,
      placement: $("sel-placement").value,
      caption: ($("inp-caption").value || "").trim() || "made by a person who will answer for it",
      creator: ($("inp-creator").value || "").trim(),
      serial: (($("inp-serial").value || "").trim()) || state.serial,
      scale: Number($("inp-scale").value) / 100,
      ink: currentInk(),
      date: dateLabel(),
    };
  }

  /* ---------- basic drawing helpers ---------- */
  function pathRoundRect(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }
  function roughCircle(c, cx, cy, radius, seed, wobble) {
    const r = rng(seed);
    const n = 72;
    c.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rad = radius * (1 + (r() - 0.5) * (wobble || 0.018));
      const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  }
  function roughLine(c, x1, y1, x2, y2, seed, amp, segments) {
    const r = rng(seed);
    const n = segments || 10;
    c.beginPath();
    c.moveTo(x1, y1);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const off = i === n ? 0 : (r() - 0.5) * 2 * (amp || 2);
      c.lineTo(x1 + dx * t + nx * off, y1 + dy * t + ny * off);
    }
  }

  /* ---------- Thumb face on canvas ---------- */
  function drawThumbFace(c, x, y, r, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot || 0);
    // body
    c.beginPath();
    c.ellipse(0, 0, r * 0.86, r, 0, 0, Math.PI * 2);
    c.fillStyle = YELLOW; c.fill();
    c.lineWidth = Math.max(2, r * 0.13); c.strokeStyle = "#171411"; c.lineJoin = "round"; c.stroke();
    // ridges
    c.lineWidth = Math.max(1.5, r * 0.085); c.lineCap = "round";
    c.beginPath(); c.moveTo(-r * 0.42, -r * 0.62); c.quadraticCurveTo(0, -r * 0.92, r * 0.42, -r * 0.62); c.stroke();
    c.beginPath(); c.moveTo(-r * 0.56, -r * 0.36); c.quadraticCurveTo(-r * 0.66, 0, -r * 0.50, r * 0.32); c.stroke();
    c.beginPath(); c.moveTo(r * 0.56, -r * 0.34); c.quadraticCurveTo(r * 0.66, 0, r * 0.50, r * 0.30); c.stroke();
    c.beginPath(); c.moveTo(-r * 0.42, r * 0.62); c.quadraticCurveTo(-r * 0.12, r * 0.86, r * 0.20, r * 0.78); c.stroke();
    // eyes
    const eye = (ex, ey, erx, ery, pr) => {
      c.beginPath(); c.ellipse(ex, ey, erx, ery, 0, 0, Math.PI * 2); c.fillStyle = PAPER; c.fill(); c.lineWidth = Math.max(2, r * 0.09); c.strokeStyle = "#171411"; c.stroke();
      c.beginPath(); c.arc(ex - erx * 0.18, ey + ery * 0.08, pr, 0, Math.PI * 2); c.fillStyle = "#171411"; c.fill();
      c.beginPath(); c.arc(ex - erx * 0.26, ey, pr * 0.32, 0, Math.PI * 2); c.fillStyle = PAPER; c.fill();
    };
    eye(-r * 0.27, -r * 0.10, r * 0.23, r * 0.26, r * 0.08);
    eye(r * 0.27, -r * 0.06, r * 0.20, r * 0.23, r * 0.07);
    // brows
    c.lineWidth = Math.max(1.8, r * 0.075); c.lineCap = "round";
    c.beginPath(); c.moveTo(-r * 0.48, -r * 0.42); c.quadraticCurveTo(-r * 0.34, -r * 0.50, -r * 0.18, -r * 0.40); c.stroke();
    c.beginPath(); c.moveTo(r * 0.15, -r * 0.36); c.quadraticCurveTo(r * 0.30, -r * 0.44, r * 0.45, -r * 0.34); c.stroke();
    // cheeks
    c.save(); c.globalAlpha = 0.5; c.fillStyle = ORANGE;
    c.beginPath(); c.ellipse(-r * 0.52, r * 0.27, r * 0.16, r * 0.09, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(r * 0.54, r * 0.29, r * 0.15, r * 0.085, 0, 0, Math.PI * 2); c.fill();
    c.restore();
    // smile
    c.lineWidth = Math.max(2, r * 0.11); c.strokeStyle = "#171411"; c.lineCap = "round";
    c.beginPath(); c.moveTo(-r * 0.33, r * 0.32); c.quadraticCurveTo(-r * 0.02, r * 0.66, r * 0.36, r * 0.28); c.stroke();
    c.lineWidth = Math.max(1.5, r * 0.065); c.strokeStyle = ORANGE;
    c.beginPath(); c.moveTo(-r * 0.15, r * 0.48); c.quadraticCurveTo(0, r * 0.56, r * 0.16, r * 0.46); c.stroke();
    c.restore();
  }

  /* ---------- arc text ---------- */
  function drawArcText(c, text, cx, cy, radius, centerAngle, font, size, spacing, weight) {
    c.save();
    c.font = `${weight || 700} ${size}px ${font}`;
    c.textAlign = "center"; c.textBaseline = "middle";
    const widths = [...text].map((ch) => c.measureText(ch).width);
    const totalAngle = widths.reduce((a, b) => a + b, 0) / radius + (spacing * (text.length - 1)) / radius;
    let angle = centerAngle - totalAngle / 2;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const half = widths[i] / 2 / radius;
      angle += half;
      const px = cx + radius * Math.sin(angle);
      const py = cy - radius * Math.cos(angle);
      c.save();
      c.translate(px, py);
      c.rotate(angle);
      c.fillText(ch, 0, 0);
      c.restore();
      angle += half + spacing / radius;
    }
    c.restore();
  }
  function drawArcTextBottom(c, text, cx, cy, radius, font, size, spacing, weight) {
    // reads left-to-right along the bottom of the circle
    c.save();
    c.font = `${weight || 700} ${size}px ${font}`;
    c.textAlign = "center"; c.textBaseline = "middle";
    const chars = [...text];
    const widths = chars.map((ch) => c.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
    let acc = -total / 2;
    for (let i = 0; i < chars.length; i++) {
      const mid = acc + widths[i] / 2;
      const offsetAngle = mid / radius; // positive = to the right of bottom center
      const theta = Math.PI - offsetAngle; // clockwise from top
      const px = cx + radius * Math.sin(theta);
      const py = cy - radius * Math.cos(theta);
      c.save();
      c.translate(px, py);
      c.rotate(offsetAngle);
      c.fillText(chars[i], 0, 0);
      c.restore();
      acc += widths[i] + spacing;
    }
    c.restore();
  }

  /* ---------- stamp styles ---------- */
  function drawRoundSeal(c, o, box) {
    const r = box / 2 * 0.92;
    c.save();
    c.rotate(-0.11);
    c.strokeStyle = o.ink.hex; c.fillStyle = o.ink.hex; c.lineCap = "round"; c.lineJoin = "round";
    roughCircle(c, 0, 0, r, 11, 0.02); c.lineWidth = r * 0.075; c.stroke();
    roughCircle(c, 0, 0, r * 0.87, 23, 0.016); c.lineWidth = r * 0.022; c.stroke();
    // dashed-ish outer ring accent in orange if dark ink
    if (!o.ink.light) {
      c.save(); c.strokeStyle = ORANGE; c.lineWidth = r * 0.028; roughCircle(c, 0, 0, r * 0.945, 31, 0.012); c.setLineDash([r * 0.13, r * 0.085]); c.stroke(); c.restore();
    }
    // top text
    let topSize = r * 0.36;
    c.font = `400 ${topSize}px Marker`;
    const topW = [..."HANDMADE"].reduce((a, ch) => a + c.measureText(ch).width, 0) + topSize * 0.12 * 8;
    const topArc = r * 0.74 * Math.PI * 0.62;
    if (topW > topArc) topSize *= topArc / topW;
    drawArcText(c, "HANDMADE", 0, 0, r * 0.735, 0, "Marker", topSize, topSize * 0.08, 400);
    // bottom text
    let botSize = r * 0.115;
    c.font = `700 ${botSize}px Mono`;
    const botText = "HUMAN-MADE, WARTS AND ALL";
    let botW = [...botText].reduce((a, ch) => a + c.measureText(ch).width, 0) + botSize * 0.22 * (botText.length - 1);
    const botArc = r * 0.76 * Math.PI * 0.72;
    if (botW > botArc) botSize *= botArc / botW;
    drawArcTextBottom(c, botText, 0, 0, r * 0.775, "Mono", botSize, botSize * 0.22, 700);
    // thumb face
    drawThumbFace(c, 0, -r * 0.05, r * 0.36, -0.05);
    // serial + date
    c.fillStyle = o.ink.hex; c.textAlign = "center"; c.textBaseline = "middle";
    const serialLine = `No. ${o.serial} · ${o.date}`;
    let sSize = r * 0.098;
    c.font = `700 ${sSize}px Mono`;
    const maxSerialW = r * 1.08;
    if (c.measureText(serialLine).width > maxSerialW) sSize *= maxSerialW / c.measureText(serialLine).width;
    c.font = `700 ${sSize}px Mono`;
    c.fillText(serialLine, 0, r * 0.56);
    c.restore();
  }

  function drawZine(c, o, w, h) {
    c.save(); c.rotate(-0.035);
    c.strokeStyle = o.ink.hex; c.fillStyle = o.ink.hex; c.lineCap = "round"; c.lineJoin = "round";
    // double wobbly frame
    const lw = Math.max(4, h * 0.025);
    c.lineWidth = lw;
    roughLine(c, -w / 2, -h / 2, w / 2, -h / 2, 13, h * 0.014, 14); c.stroke();
    roughLine(c, w / 2, -h / 2, w / 2, h / 2, 17, h * 0.014, 8); c.stroke();
    roughLine(c, w / 2, h / 2, -w / 2, h / 2, 19, h * 0.014, 14); c.stroke();
    roughLine(c, -w / 2, h / 2, -w / 2, -h / 2, 23, h * 0.014, 8); c.stroke();
    c.lineWidth = Math.max(1.5, lw * 0.35);
    roughLine(c, -w / 2 + lw * 2.2, -h / 2 + lw * 2.2, w / 2 - lw * 2.2, -h / 2 + lw * 2.2, 29, h * 0.008, 12); c.stroke();
    roughLine(c, w / 2 - lw * 2.2, -h / 2 + lw * 2.2, w / 2 - lw * 2.2, h / 2 - lw * 2.2, 31, h * 0.008, 7); c.stroke();
    roughLine(c, w / 2 - lw * 2.2, h / 2 - lw * 2.2, -w / 2 + lw * 2.2, h / 2 - lw * 2.2, 37, h * 0.008, 12); c.stroke();
    roughLine(c, -w / 2 + lw * 2.2, h / 2 - lw * 2.2, -w / 2 + lw * 2.2, -h / 2 + lw * 2.2, 41, h * 0.008, 7); c.stroke();
    // title
    c.textAlign = "center"; c.textBaseline = "middle";
    let titleSize = fitFont(c, "HANDMADE", 400, "Marker", h * 0.44, w * 0.82, 20);
    c.font = `400 ${titleSize}px Marker`;
    c.fillText("HANDMADE", 0, -h * 0.20);
    // orange underline scribble
    c.strokeStyle = ORANGE; c.lineWidth = Math.max(3, h * 0.026); c.lineCap = "round";
    roughLine(c, -w * 0.32, -h * 0.005, w * 0.32, -h * 0.025, 43, h * 0.02, 12); c.stroke();
    c.strokeStyle = o.ink.hex;
    // caption
    const capSize = Math.round(h * 0.15);
    c.font = `400 ${capSize}px Hand`;
    const cap = truncateToWidth(c, o.caption, w * 0.84);
    c.font = `400 ${capSize}px Hand`;
    c.fillStyle = o.ink.hex;
    c.fillText(cap, 0, h * 0.14);
    // bottom line
    const metaBase = Math.round(h * 0.083);
    const meta = (o.creator ? `by ${o.creator} · ` : "") + `${o.serial} · ${o.date}`;
    let metaSize = metaBase;
    c.fillStyle = o.ink.hex;
    while (metaSize > 10) {
      c.font = `700 ${metaSize}px Mono`;
      if (c.measureText(meta).width <= w * 0.84) break;
      metaSize -= 1;
    }
    c.font = `700 ${metaSize}px Mono`;
    c.fillText(meta, 0, h * 0.32);
    c.restore();
  }

  function drawSticker(c, o, w, h) {
    c.save(); c.rotate(0.045);
    c.lineJoin = "round"; c.lineCap = "round";
    // shadow
    c.fillStyle = o.ink.light ? "#000000" : "#171411";
    pathRoundRect(c, -w / 2 + h * 0.035, -h / 2 + h * 0.05, w, h, h * 0.16); c.fill();
    // paper body
    c.fillStyle = PAPER;
    pathRoundRect(c, -w / 2, -h / 2, w, h, h * 0.16); c.fill();
    c.strokeStyle = o.ink.light ? "#171411" : o.ink.hex; c.lineWidth = Math.max(4, h * 0.035); c.stroke();
    pathRoundRect(c, -w / 2 + h * 0.07, -h / 2 + h * 0.07, w - h * 0.14, h - h * 0.14, h * 0.11); c.lineWidth = Math.max(1.5, h * 0.012); c.stroke();
    // thumb
    drawThumbFace(c, -w * 0.35, 0, h * 0.32, -0.08);
    // title
    const textLeft = -w * 0.24;
    c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = o.ink.light ? "#171411" : o.ink.hex;
    const title = "HANDMADE";
    let tSize = fitFont(c, title, 400, "Marker", h * 0.33, w * 0.57, 14);
    c.font = `400 ${tSize}px Marker`;
    // orange highlight bar
    c.save(); c.fillStyle = YELLOW; c.globalAlpha = 0.85;
    const tw = c.measureText(title).width;
    c.fillRect(textLeft - h * 0.02, -h * 0.125, tw + h * 0.04, tSize * 0.52);
    c.restore();
    c.fillStyle = o.ink.light ? "#171411" : o.ink.hex;
    c.fillText(title, textLeft, -h * 0.16);
    // caption (shrink to fit rather than cutting the thought off)
    const maxTextW = w * 0.58;
    let capSize = Math.round(h * 0.145);
    c.fillStyle = o.ink.light ? "#171411" : o.ink.hex;
    while (capSize > Math.round(h * 0.075)) {
      c.font = `400 ${capSize}px Hand`;
      if (c.measureText(o.caption).width <= maxTextW) break;
      capSize -= 2;
    }
    c.font = `400 ${capSize}px Hand`;
    c.fillText(o.caption, textLeft, h * 0.075);
    // meta
    const meta = (o.creator ? `${o.creator} · ` : "") + `${o.serial} · ${o.date}`;
    let metaSize = Math.round(h * 0.078);
    c.fillStyle = o.ink.light ? "#3b342d" : o.ink.hex;
    while (metaSize > 9) {
      c.font = `700 ${metaSize}px Mono`;
      if (c.measureText(meta).width <= maxTextW) break;
      metaSize -= 1;
    }
    c.font = `700 ${metaSize}px Mono`;
    c.fillText(meta, textLeft, h * 0.29);
    c.restore();
  }

  function drawStrip(c, o, W, H, base) {
    const barH = clamp(base * 0.158 * o.scale, 96, 260);
    const darkBar = o.ink.light;
    const bg = darkBar ? "#171411" : PAPER;
    const fg = darkBar ? o.ink.hex : o.ink.hex;
    const accent = darkBar ? ORANGE : ORANGE;
    const y0 = H - barH;
    c.save();
    c.fillStyle = bg; c.fillRect(0, y0, W, barH);
    c.strokeStyle = darkBar ? o.ink.hex : "#171411"; c.lineWidth = Math.max(4, barH * 0.035);
    roughLine(c, 0, y0, W, y0, 7, 2.5, 26); c.stroke();
    // thumb face left
    const faceR = barH * 0.32;
    drawThumbFace(c, 24 + faceR * 1.05, y0 + barH * 0.52, faceR, -0.06);
    // title
    const titleSize = barH * 0.34;
    c.font = `400 ${titleSize}px Marker`; c.textBaseline = "middle"; c.textAlign = "left"; c.fillStyle = fg;
    const titleX = 24 + faceR * 2.25;
    c.fillText("HANDMADE", titleX, y0 + barH * 0.37);
    // small underline
    c.strokeStyle = accent; c.lineWidth = Math.max(2, barH * 0.024); c.lineCap = "round";
    roughLine(c, titleX + 2, y0 + barH * 0.60, titleX + titleSize * 2.05, y0 + barH * 0.585, 31, 2, 9); c.stroke();
    // right text block
    const rightX = W - 26;
    c.textAlign = "right"; c.fillStyle = fg;
    let metaSize = Math.round(clamp(barH * 0.108, 13, 30));
    let capSize = Math.round(clamp(barH * 0.165, 17, 46));
    const lines = [];
    lines.push({ text: o.caption, font: `400 ${capSize}px Hand`, color: fg });
    const metaParts = [];
    if (o.creator) metaParts.push("by " + o.creator);
    metaParts.push(o.serial, o.date);
    lines.push({ text: metaParts.join(" · "), font: `700 ${metaSize}px Mono`, color: darkBar ? "#d8ccbe" : "#4b4238" });
    // available width: from title end + 24px to right edge
    c.font = `400 ${titleSize}px Marker`;
    const titleEnd = titleX + c.measureText("HANDMADE").width + 28;
    const avail = Math.max(120, rightX - titleEnd);
    let totalH = 0;
    const fitted = lines.map((l) => {
      let size = parseInt(l.font.match(/(\d+)px/)[1], 10);
      const family = l.font.includes("Hand") ? "Hand" : "Mono";
      const weight = l.font.includes("700") ? 700 : 400;
      while (size > 11) { c.font = `${weight} ${size}px ${family}`; if (c.measureText(l.text).width <= avail) break; size -= 1; }
      c.font = `${weight} ${size}px ${family}`;
      totalH += size * 1.25;
      return { ...l, size, family, weight };
    });
    let cursorY = y0 + barH / 2 - totalH / 2 + fitted[0].size * 0.55;
    for (const l of fitted) {
      c.font = `${l.weight} ${l.size}px ${l.family}`;
      c.fillStyle = l.color;
      c.fillText(truncateToWidth(c, l.text, avail), rightX, cursorY);
      cursorY += l.size * 1.25;
    }
    c.restore();
  }

  /* ---------- blank page ---------- */
  function drawBlankPage(c, W, H) {
    c.save();
    c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
    // grid
    c.strokeStyle = "rgba(43, 80, 255, 0.13)"; c.lineWidth = 1.5;
    for (let x = 150; x < W; x += 48) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 48; y < H; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.strokeStyle = "rgba(255, 92, 53, 0.45)"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(150, 0); c.lineTo(150, H); c.stroke();
    // holes
    for (let y = 110; y < H; y += 118) {
      c.beginPath(); c.arc(62, y, 17, 0, Math.PI * 2); c.fillStyle = "#eadbc6"; c.fill(); c.lineWidth = 3; c.strokeStyle = "rgba(23,20,17,.18)"; c.stroke();
    }
    // header
    c.fillStyle = "#171411"; c.textAlign = "left"; c.textBaseline = "alphabetic";
    c.font = "700 25px Mono"; c.fillText("HANDMADE STUDIO · STARTER SHEET", 196, 112);
    c.font = "400 26px Hand"; c.fillStyle = "#5d5449"; c.fillText("no. " + state.serial + " · " + dateLabel(), 196, 150);
    // thumb image
    if (state.thumbImg && state.thumbImg.complete) {
      const sz = 560;
      c.save(); c.translate(W * 0.57, H * 0.53); c.rotate(0.06); c.drawImage(state.thumbImg, -sz / 2, -sz / 2, sz, sz); c.restore();
    }
    // hand-written note
    c.save(); c.translate(198, 280); c.rotate(-0.04);
    c.font = "400 92px Marker"; c.fillStyle = "#171411"; c.fillText("draw", 0, 0); c.fillText("something", 0, 94); c.fillText("badly", 0, 188);
    c.strokeStyle = ORANGE; c.lineWidth = 10; c.lineCap = "round";
    roughLine(c, -2, 206, 330, 198, 5, 5, 10); c.stroke();
    c.font = "400 34px Hand"; c.fillStyle = "#4b4238"; c.fillText("today. your thumb is", 4, 258); c.fillText("still a feature.", 4, 300);
    c.restore();
    // doodle arrow
    c.save(); c.strokeStyle = "#171411"; c.lineWidth = 6; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(470, 558); c.quadraticCurveTo(610, 620, 700, 520); c.stroke();
    c.beginPath(); c.moveTo(700, 520); c.lineTo(656, 526); c.moveTo(700, 520); c.lineTo(688, 564); c.stroke();
    c.restore();
    // bottom note
    c.font = "700 22px Mono"; c.fillStyle = "#6a5e51"; c.textAlign = "left";
    c.fillText("AI can fake perfect. It can't fake handmade.", 196, H - 46);
    c.restore();
  }

  /* ---------- render ---------- */
  function computeImageSize(nw, nh) {
    const maxDim = Math.max(nw, nh);
    let s = 1;
    if (maxDim > 1600) s = 1600 / maxDim;
    else if (maxDim < 1000) s = 1000 / maxDim;
    return { w: Math.round(nw * s), h: Math.round(nh * s) };
  }

  function render() {
    if (!ctx) return;
    const o = readControls();
    const base = Math.min(canvas.width || 1200, canvas.height || 1200);
    if (state.mode === "image" && state.img) {
      const size = computeImageSize(state.img.naturalWidth, state.img.naturalHeight);
      if (canvas.width !== size.w || canvas.height !== size.h) { canvas.width = size.w; canvas.height = size.h; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(state.img, 0, 0, canvas.width, canvas.height);
      $("preview-meta").textContent = `Your image · ${state.img.naturalWidth} × ${state.img.naturalHeight} px original · exported at ${canvas.width} × ${canvas.height} px · processed locally`;
    } else {
      if (canvas.width !== 1200 || canvas.height !== 1200) { canvas.width = 1200; canvas.height = 1200; }
      ctx.clearRect(0, 0, 1200, 1200);
      drawBlankPage(ctx, 1200, 1200);
      $("preview-meta").textContent = "Sketchbook starter page · 1200 × 1200 px · upload your own image for a stable content hash";
    }
    drawStampOnCanvas(ctx, canvas.width, canvas.height, o);
  }

  function drawStampOnCanvas(c, W, H, o) {
    const base = Math.min(W, H);
    if (o.style === "strip") { drawStrip(c, o, W, H, base); return; }
    let boxW, boxH;
    if (o.style === "round") { boxW = boxH = base * 0.385 * o.scale; }
    else if (o.style === "zine") { boxW = base * 0.64 * o.scale; boxH = base * 0.34 * o.scale; }
    else { boxW = base * 0.66 * o.scale; boxH = base * 0.25 * o.scale; }
    const margin = Math.max(24, base * 0.045);
    let cx, cy;
    if (o.placement === "br") { cx = W - margin - boxW / 2; cy = H - margin - boxH / 2; }
    else if (o.placement === "bl") { cx = margin + boxW / 2; cy = H - margin - boxH / 2; }
    else if (o.placement === "tr") { cx = W - margin - boxW / 2; cy = margin + boxH / 2; }
    else if (o.placement === "tl") { cx = margin + boxW / 2; cy = margin + boxH / 2; }
    else { cx = W / 2; cy = H / 2; }
    // Keep the stamp inside the canvas even after rotation
    const pad = boxW * 0.09;
    cx = clamp(cx, margin * 0.4 + boxW / 2 + pad, W - margin * 0.4 - boxW / 2 - pad);
    cy = clamp(cy, margin * 0.4 + boxH / 2 + pad, H - margin * 0.4 - boxH / 2 - pad);

    c.save();
    c.globalAlpha = 0.95;
    c.translate(cx, cy);
    // little paper shadow for readability
    if (o.style === "zine") {
      c.save(); c.fillStyle = "rgba(251,246,238,0.82)"; c.strokeStyle = "rgba(23,20,17,0.22)"; c.lineWidth = 3;
      c.translate(6, 8); pathRoundRect(c, -boxW / 2 - 10, -boxH / 2 - 10, boxW + 20, boxH + 20, 16); c.fill();
      c.restore();
    }
    if (o.style === "round") drawRoundSeal(c, o, boxW);
    else if (o.style === "zine") drawZine(c, o, boxW, boxH);
    else drawSticker(c, o, boxW, boxH);
    c.restore();
  }

  /* ---------- upload / state ---------- */
  function setHashDisplay() {
    $("serial-display").textContent = state.serial;
    $("hash-display").textContent = state.origHash ? "0x" + state.origHash : "Upload an original image to compute a local content hash. (No server involved.)";
  }
  function updateRegistryAvailability() {
    const btn = $("btn-register");
    const status = $("reg-status");
    const { net, registryAddress } = getRegistryConfig();
    $("reg-network-label").innerHTML = net === "base"
      ? "<strong>Mainnet mode: Base.</strong> Registering writes a real transaction and costs real gas. Verify the contract address first."
      : "<strong>Testnet mode: Base Sepolia.</strong> Test ETH only — no real money, no real value. Use a fresh test wallet. Never connect a wallet that holds real funds.";
    if (state.mode !== "image" || !state.origHash) {
      btn.disabled = true; btn.textContent = "Register on " + (net === "base" ? "Base" : "testnet");
      status.className = "registry-status pending"; status.textContent = "Upload your original image file to enable Registry signing."; return;
    }
    if (!registryAddress) {
      btn.disabled = true; btn.textContent = "Registry address not configured";
      status.className = "registry-status pending"; status.textContent = "The Registry contract address has not been added to config.js yet. Check registry.html for deployment status."; return;
    }
    if (!window.ethereum) {
      btn.disabled = true; btn.textContent = "Open in a wallet-enabled browser";
      status.className = "registry-status pending"; status.textContent = "No browser wallet detected. Use a fresh test wallet on " + (net === "base" ? "Base" : "Base Sepolia") + " — never one holding real funds. Never share your seed phrase or private key."; return;
    }
    btn.disabled = false; btn.textContent = "Register on " + (net === "base" ? "Base" : "Base Sepolia testnet");
    status.className = "registry-status pending"; status.textContent = "Ready. Registration is optional and mints nothing; it records your wallet, content hash and pledge on-chain.";
  }
  function resetToBlank() {
    state.mode = "blank"; state.img = null; state.file = null; state.origHash = null; state.serial = "HM-UNFILED";
    if (state.imgUrl) { URL.revokeObjectURL(state.imgUrl); state.imgUrl = null; }
    $("inp-serial").value = "";
    $("btn-remove").hidden = true;
    setHashDisplay(); updateRegistryAvailability(); render();
  }
  async function handleFile(file) {
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) { HM.toast("That doesn't look like an image file."); return; }
    if (file.size > 25 * 1024 * 1024) { HM.toast("That file is over 25 MB. Try a smaller one."); return; }
    try {
      const buf = await file.arrayBuffer();
      const hash = await sha256Hex(buf);
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        if (state.imgUrl) URL.revokeObjectURL(state.imgUrl);
        state.imgUrl = url; state.img = img; state.file = file; state.origHash = hash;
        state.serial = "HM-" + hash.slice(0, 6).toUpperCase();
        state.mode = "image";
        $("inp-serial").value = "";
        $("btn-remove").hidden = false;
        if (img.naturalWidth < 16 || img.naturalHeight < 16) { HM.toast("That image is too small to stamp well."); resetToBlank(); return; }
        setHashDisplay(); updateRegistryAvailability(); render();
        HM.toast("Image loaded locally. Nothing was uploaded.");
      };
      img.onerror = () => { URL.revokeObjectURL(url); HM.toast("Could not read that image. Try PNG, JPG or WebP."); };
      img.src = url;
    } catch (err) { HM.toast("Could not read that file."); }
  }
  function getExportedBlob() {
    return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
  }
  function buildShareText() {
    const o = readControls();
    const stamp = state.serial !== "HM-UNFILED" ? ` (${state.serial})` : "";
    return `${o.caption} — stamped by HANDMADE${stamp}. AI can fake perfect. It can't fake handmade. Make yours free: ${C.siteUrl}studio.html #HANDMADE`;
  }
  async function downloadPng() {
    const blob = await getExportedBlob();
    if (!blob) { HM.toast("Export failed. Try again."); return; }
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url; a.download = `handmade-${(state.serial || "stamp").toLowerCase()}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    HM.toast("Stamped PNG downloaded. Go post it somewhere.");
  }
  async function shareX() {
    await downloadPng();
    window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(buildShareText()), "_blank", "noopener,noreferrer");
  }
  async function shareFarcaster() {
    await downloadPng();
    window.open("https://warpcast.com/~/compose?text=" + encodeURIComponent(buildShareText()), "_blank", "noopener,noreferrer");
  }
  async function shareDevice() {
    try {
      const blob = await getExportedBlob();
      const file = new File([blob], `handmade-${(state.serial || "stamp").toLowerCase()}.png`, { type: "image/png" });
      const text = buildShareText();
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text, title: "My HANDMADE stamp" });
      } else if (navigator.share) {
        await navigator.share({ title: "My HANDMADE stamp", text, url: C.siteUrl + "studio.html" });
      } else {
        HM.copyText(text, "Device sharing not available — caption + link copied instead.");
      }
    } catch (err) { if (err && err.name !== "AbortError") HM.copyText(buildShareText(), "Sharing not available — caption + link copied instead."); }
  }
  function copyCaption() { HM.copyText(buildShareText(), "Caption + link copied."); }

  /* ---------- registry ---------- */
  const REGISTRY_ABI = [
    "function attest(bytes32 contentHash, string title, string medium, string statement) returns (uint256 id)",
    "event Attested(uint256 indexed id, address indexed creator, bytes32 indexed contentHash, string title, string medium, string statement)",
  ];
  function getRegistryConfig() {
    const d = C.deployments || {};
    const liveMainnet = C.launchStatus === "LIVE" && d.base && d.base.registryAddress;
    if (liveMainnet) return { net: "base", ...d.base };
    const t = d.baseSepolia || {};
    return { net: "baseSepolia", ...t };
  }
  async function ensureChain(net) {
    const hexChain = net === "base" ? "0x2105" : "0x14a34";
    try {
      await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: hexChain }] });
    } catch (err) {
      if (err && (err.code === 4902 || err.code === -32603)) {
        const params = net === "base"
          ? { chainId: hexChain, chainName: "Base", nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 }, rpcUrls: ["https://mainnet.base.org"], blockExplorerUrls: ["https://basescan.org"] }
          : { chainId: hexChain, chainName: "Base Sepolia", nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 }, rpcUrls: ["https://sepolia.base.org"], blockExplorerUrls: ["https://sepolia.basescan.org"] };
        await window.ethereum.request({ method: "wallet_addEthereumChain", params: [params] });
      } else { throw err; }
    }
  }
  async function registerOnChain() {
    if (state.registering) return;
    const status = $("reg-status");
    const btn = $("btn-register");
    const { net, registryAddress, explorer } = getRegistryConfig();
    if (!state.origHash || state.mode !== "image") { HM.toast("Upload your original image first."); return; }
    if (!registryAddress) { HM.toast("Registry address not configured."); return; }
    if (!window.ethereum) { HM.toast("No browser wallet detected."); return; }
    if (!window.ethers) { status.className = "registry-status err"; status.textContent = "ethers.js failed to load. Check your connection and reload."; return; }
    const title = $("reg-title").value.trim();
    const medium = $("reg-medium").value.trim();
    const statement = $("reg-statement").value.trim();
    const checks = [
      [title && byteLength(title) <= 80, "Title must be 1–80 bytes (UTF-8)."],
      [medium && byteLength(medium) <= 32, "Medium must be 1–32 bytes (UTF-8)."],
      [statement && byteLength(statement) <= 280, "Pledge must be 1–280 bytes (UTF-8)."],
    ];
    const bad = checks.find((c) => !c[0]);
    if (bad) { status.className = "registry-status err"; status.textContent = bad[1]; return; }
    state.registering = true; btn.disabled = true;
    try {
      status.className = "registry-status pending";
      status.textContent = "1/3 Switching wallet to " + (net === "base" ? "Base" : "Base Sepolia") + "…";
      await ensureChain(net);
      status.textContent = "2/3 Waiting for wallet approval…";
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(registryAddress, REGISTRY_ABI, signer);
      const hashBytes = "0x" + state.origHash;
      const tx = await contract.attest(hashBytes, title, medium, statement);
      status.textContent = "3/3 Transaction sent " + tx.hash.slice(0, 12) + "… waiting for confirmation.";
      const receipt = await tx.wait();
      let entryId = "";
      for (const log of receipt.logs) {
        try { const parsed = contract.interface.parseLog(log); if (parsed && parsed.name === "Attested") entryId = parsed.args.id.toString(); } catch (e) { /* ignore */ }
      }
      const link = `${explorer}/tx/${tx.hash}`;
      status.className = "registry-status ok";
      status.innerHTML = `Registered${entryId ? " as entry #" + HM.escapeHtml(entryId) : ""}. <a href="${link}" target="_blank" rel="noopener noreferrer">View transaction ↗</a> · <a href="registry.html">See the Registry</a>`;
      HM.toast("Registered on-chain. Your pledge is public.");
    } catch (err) {
      const msg = (err && (err.shortMessage || err.message)) || String(err);
      status.className = "registry-status err";
      status.textContent = /user rejected|denied|rejected/i.test(msg) ? "Transaction rejected in your wallet. Nothing was sent." : "Registration failed: " + msg.slice(0, 220);
    } finally {
      state.registering = false; btn.disabled = false;
    }
  }

  /* ---------- init ---------- */
  function init() {
    if (!canvas) return;
    // preload thumb for blank page
    const t = new Image(); t.onload = () => { state.thumbImg = t; render(); }; t.src = "assets/brand/handmade-thumb-1024.png";
    state.thumbImg = t;
    setHashDisplay();
    render();
    updateRegistryAvailability();

    const fileInput = $("file-input");
    $("btn-upload").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => { const f = e.target.files && e.target.files[0]; if (f) handleFile(f); fileInput.value = ""; });
    $("btn-blank").addEventListener("click", () => { resetToBlank(); HM.toast("Fresh sketchbook page loaded."); });
    $("btn-remove").addEventListener("click", () => { resetToBlank(); HM.toast("Image removed. Nothing was stored."); });
    const dz = $("dropzone");
    ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); e.stopPropagation(); dz.classList.add("drag"); }));
    ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); e.stopPropagation(); dz.classList.remove("drag"); }));
    dz.addEventListener("drop", (e) => { const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) handleFile(f); });
    // Also allow dropping onto the preview stage
    const stage = $("preview-stage");
    ["dragenter", "dragover"].forEach((ev) => stage.addEventListener(ev, (e) => { e.preventDefault(); stage.style.outline = "4px dashed var(--orange)"; }));
    ["dragleave", "drop"].forEach((ev) => stage.addEventListener(ev, (e) => { e.preventDefault(); stage.style.outline = ""; }));
    stage.addEventListener("drop", (e) => { const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) handleFile(f); });

    ["sel-style", "sel-placement", "inp-caption", "inp-creator", "inp-serial"].forEach((id) => $(id).addEventListener("input", render));
    document.querySelectorAll('input[name="ink"]').forEach((el) => el.addEventListener("change", render));
    $("inp-scale").addEventListener("input", () => { $("scale-value").textContent = $("inp-scale").value + "%"; render(); });

    $("btn-download").addEventListener("click", downloadPng);
    $("btn-copy-caption").addEventListener("click", copyCaption);
    $("btn-share-x").addEventListener("click", shareX);
    $("btn-share-farcaster").addEventListener("click", shareFarcaster);
    $("btn-share-device").addEventListener("click", shareDevice);
    $("btn-register").addEventListener("click", registerOnChain);

    if (window.ethereum) {
      window.ethereum.on && window.ethereum.on("chainChanged", () => updateRegistryAvailability());
      window.ethereum.on && window.ethereum.on("accountsChanged", () => updateRegistryAvailability());
    }
    // Wait for brand fonts so the first render uses them
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load("40px Marker"), document.fonts.load("40px Hand"), document.fonts.load("700 20px Mono")]).then(() => render()).catch(() => {});
    }
  }
  document.addEventListener("DOMContentLoaded", init);
})();
