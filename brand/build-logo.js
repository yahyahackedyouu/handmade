// Builds vector + raster brand logos from local open-source fonts and the hand-authored Thumb mark.
const fs = require("fs");
const path = require("path");
const opentype = require("opentype.js");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
const FONTS = path.join(ROOT, "brand", "fonts");
const OUT = path.join(ROOT, "brand", "exports");
const SRC = path.join(ROOT, "brand", "src");
fs.mkdirSync(OUT, { recursive: true });

const loadFont = (name) => {
  const buf = fs.readFileSync(path.join(FONTS, name));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const marker = loadFont("PermanentMarker-Regular.ttf");
const hand = loadFont("PatrickHand-Regular.ttf");
const mono = loadFont("SpaceMono-Bold.ttf");

const INK = "#171411";
const PAPER = "#F5EBDD";
const ORANGE = "#FF5C35";
const YELLOW = "#FFE45C";
const BLUE = "#2B50FF";

function textPath(font, text, size, opts = {}) {
  const { jitterY = 0, rotJitter = 0, tracking = 0, seed = 1, fill = INK } = opts;
  let x = 0;
  const parts = [];
  const chars = [...text];
  let state = seed >>> 0;
  const rand = () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296 - 0.5) * 2;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const w = font.getAdvanceWidth(ch, size);
    if (ch.trim()) {
      const p = font.getPath(ch, 0, 0, size);
      const dy = jitterY ? rand() * jitterY : 0;
      const rot = rotJitter ? rand() * rotJitter : 0;
      const d = p.toPathData(2);
      parts.push(`<path d="${d}" fill="${fill}" transform="translate(${(x + w / 2).toFixed(1)} ${(dy + size * 0.08).toFixed(1)}) rotate(${rot.toFixed(1)}) translate(${(-w / 2).toFixed(1)} 0)"/>`);
    }
    x += w + tracking;
  }
  return { width: x - tracking, markup: parts.join("\n") };
}

function thumbInline(transform) {
  const svg = fs.readFileSync(path.join(SRC, "thumb.svg"), "utf8");
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return `<g transform="${transform}">${inner}</g>`;
}

function wordmark(opts = {}) {
  const { width = 1200, fill = INK, taglineFill = INK, withTagline = true, seed = 5 } = opts;
  const wm = textPath(marker, "HANDMADE", 250, { jitterY: 13, rotJitter: 4.5, tracking: 2, seed, fill });
  const scale = width / wm.width;
  // scribble underline (two overlapping marker strokes)
  const underline = `
    <g transform="translate(0 ${295}) scale(${scale})">
      <path d="M 12 6 C 240 24 560 -8 860 12 C 990 20 1090 14 1168 4" fill="none" stroke="${ORANGE}" stroke-width="18" stroke-linecap="round"/>
      <path d="M 44 28 C 260 44 610 14 1136 28" fill="none" stroke="${ORANGE}" stroke-width="9" stroke-linecap="round" opacity="0.85"/>
    </g>`;
  let tag = "";
  if (withTagline) {
    const tg = textPath(mono, "HUMAN-MADE, WARTS AND ALL.", 34, { tracking: 5, fill: taglineFill, seed: 9 });
    const ts = Math.min(1, (width / tg.width));
    tag = `<g transform="translate(8 ${385}) scale(${ts})">${tg.markup}</g>`;
  }
  return {
    svg: `<g transform="scale(${scale})">${wm.markup}</g>${underline}${tag}`,
    width,
    height: withTagline ? 405 : 330,
  };
}

async function renderSvg(svgString, outNames, width) {
  const svgPath = path.join(OUT, outNames.svg);
  fs.writeFileSync(svgPath, svgString);
  for (const [name, w] of outNames.png) {
    await sharp(Buffer.from(svgString), { density: 144 }).resize({ width: w }).png().toFile(path.join(OUT, name));
  }
}

async function main() {
  // Horizontal lockup
  {
    const W = 2000, H = 760;
    const wm = wordmark({ width: 1240, seed: 5 });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      ${thumbInline("translate(50 140) scale(0.56)")}
      <g transform="translate(700 170)">${wm.svg}</g>
    </svg>`;
    await renderSvg(svg, { svg: "handmade-logo-horizontal.svg", png: [["handmade-logo-horizontal-2000.png", 2000], ["handmade-logo-horizontal-1000.png", 1000], ["handmade-logo-horizontal-600.png", 600]] }, 2000);
  }
  // Stacked lockup
  {
    const W = 1600, H = 1750;
    const wm = wordmark({ width: 1360, seed: 7 });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      ${thumbInline("translate(350 40) scale(0.88)")}
      <g transform="translate(120 990)">${wm.svg}</g>
    </svg>`;
    await renderSvg(svg, { svg: "handmade-logo-stacked.svg", png: [["handmade-logo-stacked-1600.png", 1600], ["handmade-logo-stacked-800.png", 800]] }, 1600);
  }
  // Transparent Thumb mark
  await renderSvg(fs.readFileSync(path.join(SRC, "thumb.svg"), "utf8"), { svg: "handmade-thumb.svg", png: [["handmade-thumb-1024.png", 1024], ["handmade-thumb-512.png", 512], ["handmade-thumb-256.png", 256]] }, 1024);

  // Token icon: orange background, Thumb mark, slight rotation, subtle halftone dots and stickers
  {
    const inner = fs.readFileSync(path.join(SRC, "thumb.svg"), "utf8").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
      <defs>
        <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="3.4" fill="#000" opacity="0.13"/>
        </pattern>
      </defs>
      <rect width="1024" height="1024" fill="${ORANGE}"/>
      <rect width="1024" height="1024" fill="url(#dots)"/>
      <circle cx="512" cy="512" r="452" fill="none" stroke="${INK}" stroke-width="22" stroke-dasharray="4 26" stroke-linecap="round" opacity="0.9"/>
      <circle cx="512" cy="512" r="480" fill="${YELLOW}" opacity="0.18"/>
      <g transform="translate(112 96) scale(0.79) rotate(-3 512 512)">${inner}</g>
      <g transform="translate(70 880) rotate(-6)">
        <rect x="0" y="0" width="360" height="72" rx="10" fill="${INK}"/>
        <text x="180" y="53" text-anchor="middle" font-family="Permanent Marker" font-size="55" fill="${YELLOW}">$HANDMADE</text>
      </g>
    </svg>`;
    // Note: SVG rasterization does not load external fonts; the token icon uses no text outside system fallback,
    // so draw the $HANDMADE sticker via vector paths instead in the final pass below.
    const wmSmall = textPath(marker, "$HANDMADE", 58, { tracking: 1, fill: YELLOW, seed: 3 });
    const scaled = `<g transform="translate(64 874) rotate(-6)"><rect x="-10" y="-8" width="${(wmSmall.width + 46).toFixed(0)}" height="82" rx="10" fill="${INK}"/><g transform="translate(14 0)">${wmSmall.markup}</g></g>`;
    const finalSvg = svg.replace(/<g transform="translate\(70 880\)[\s\S]*?<\/g>\s*<\/svg>/, scaled + "</svg>");
    await renderSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${finalSvg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")}</svg>`, { svg: "handmade-token.svg", png: [["handmade-token-1024.png", 1024], ["handmade-token-512.png", 512], ["handmade-token-256.png", 256], ["handmade-token-64.png", 64]] }, 1024);
  }

  // Stamp seal (circular text via SVG textPath using local font won't render with sharp; build text on path manually with opentype)
  {
    const W = 1200, H = 1200, cx = 600, cy = 600;
    const ringText = (text, radius, startAngleDeg, fontSize, fill, step) => {
      // startAngleDeg: 0 = top, clockwise
      const total = [...text].reduce((a, ch) => a + marker.getAdvanceWidth(ch, fontSize), 0) + step * ([...text].length - 1);
      let acc = -total / 2;
      const out = [];
      for (const ch of text) {
        const w = marker.getAdvanceWidth(ch, fontSize);
        if (ch.trim()) {
          const angleDeg = startAngleDeg + ((acc + w / 2) / (2 * Math.PI * radius)) * 360;
          const a = (angleDeg - 90) * Math.PI / 180;
          const px = cx + radius * Math.cos(a);
          const py = cy + radius * Math.sin(a);
          const p = marker.getPath(ch, 0, 0, fontSize);
          out.push(`<path d="${p.toPathData(2)}" fill="${fill}" transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${angleDeg.toFixed(1)}) translate(${(-w / 2).toFixed(1)} ${(fontSize * 0.34).toFixed(1)})"/>`);
        }
        acc += w + step;
      }
      return out.join("\n");
    };
    const ringTextBottom = (text, radius, fontSize, fill, step) => {
      const total = [...text].reduce((a, ch) => a + marker.getAdvanceWidth(ch, fontSize), 0) + step * ([...text].length - 1);
      let acc = -total / 2;
      const out = [];
      for (const ch of text) {
        const w = marker.getAdvanceWidth(ch, fontSize);
        if (ch.trim()) {
          const angleDeg = 180 - ((acc + w / 2) / (2 * Math.PI * radius)) * 360;
          const a = (angleDeg - 90) * Math.PI / 180;
          const px = cx + radius * Math.cos(a);
          const py = cy + radius * Math.sin(a);
          const p = marker.getPath(ch, 0, 0, fontSize);
          out.push(`<path d="${p.toPathData(2)}" fill="${fill}" transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(angleDeg - 180).toFixed(1)}) translate(${(-w / 2).toFixed(1)} ${(fontSize * 0.34).toFixed(1)})"/>`);
        }
        acc += w + step;
      }
      return out.join("\n");
    };
    const inner = fs.readFileSync(path.join(SRC, "thumb.svg"), "utf8").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    const seal = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      <g opacity="0.92">
        <circle cx="600" cy="600" r="530" fill="none" stroke="${INK}" stroke-width="24" stroke-dasharray="180 10 260 12 90 9" stroke-linecap="round"/>
        <circle cx="600" cy="600" r="470" fill="none" stroke="${INK}" stroke-width="9"/>
        ${ringText("HANDMADE", 400, 0, 150, INK, 8)}
        ${ringTextBottom("HUMAN-MADE, WARTS AND ALL", 425, 52, INK, 5)}
        ${thumbInline("translate(355 300) scale(0.48) rotate(-4 512 512)")}
        <g transform="translate(478 850) rotate(-3)"><rect x="-76" y="-34" width="320" height="62" rx="8" fill="${ORANGE}" stroke="${INK}" stroke-width="7"/><g transform="translate(30 15)">${textPath(mono, "EST. 2026", 36, { tracking: 2, fill: INK, seed: 2 }).markup}</g></g>
      </g>
    </svg>`;
    await renderSvg(seal, { svg: "handmade-stamp.svg", png: [["handmade-stamp-1200.png", 1200], ["handmade-stamp-600.png", 600]] }, 1200);
  }
  console.log("Brand logo assets built.");
}
main().catch((e) => { console.error(e); process.exit(1); });
