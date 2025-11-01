// utils/exporter.js

// --- Utilities ---
function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function styleObjToString(style = {}) {
  if (!style || typeof style !== "object") return "";
  return Object.entries(style)
    .map(
      ([key, value]) =>
        `${key.replace(/([A-Z])/g, "-$1").toLowerCase()}:${value};`
    )
    .join("");
}

// --- Default CSS for exported pages ---
const DEFAULT_CSS = `
html,body {margin:0;padding:0;font-family:'Inter',system-ui,sans-serif;background:#fff;color:#111;}
.container {max-width:1100px;margin:auto;padding:32px;}
img {max-width:100%;height:auto;border-radius:8px;}
button,a,input,textarea,select{font:inherit;}
.btn{display:inline-block;padding:10px 20px;border-radius:8px;text-decoration:none;cursor:pointer;}
p{margin:0;}
.tabs{border-bottom:1px solid #e5e7eb;margin-bottom:12px;display:flex;gap:8px;}
.tab-btn{padding:8px 12px;border:none;background:transparent;cursor:pointer;}
.tab-btn.active{color:#4338ca;border-bottom:2px solid #4338ca;}
.tab-panel{display:none;}
.tab-panel.active{display:block;}
.card{padding:16px;border:1px solid #e5e7eb;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.05);}
.row{display:flex;flex-wrap:wrap;gap:12px;}
.col{display:flex;flex-direction:column;gap:12px;}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;}
`;

// --- Render individual element to HTML ---
function renderElement(el, elementsMap) {
  if (!el) return "";
  const { type, props = {}, children = [] } = el;
  const styleInline = styleObjToString(props.style || {});
  const cls = props.className || "";

  switch (type) {
    case "text":
      return `<p class="${cls}" style="${styleInline}">${escapeHtml(
        props.text || ""
      )}</p>`;
    case "button":
      return `<a href="${escapeHtml(props.link || "#")}" class="btn ${cls}" style="${styleInline}">${escapeHtml(
        props.label || ""
      )}</a>`;
    case "image":
      return `<img src="${escapeHtml(props.src || "")}" alt="${escapeHtml(
        props.alt || "Image"
      )}" class="${cls}" style="${styleInline}"/>`;
    case "video": {
      const src = props.src || "";
      if (!src) return `<div class="card">No video source</div>`;

      // --- YouTube embed support with fallback ---
      const youtubeMatch =
        src.match(
          /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([a-zA-Z0-9_-]{11})/
        );
      if (youtubeMatch) {
        const videoId = youtubeMatch[1];
        const embedUrl = `https://www.youtube.com/embed/${videoId}`;
        return `
<iframe src="${embedUrl}" class="${cls}" style="${styleInline};width:100%;aspect-ratio:16/9;" frameborder="0" allowfullscreen></iframe>
<p><a href="https://youtu.be/${videoId}" target="_blank">Watch on YouTube</a></p>`;
      }

      // --- Regular video file ---
      return `<video controls class="${cls}" style="${styleInline};width:100%;"><source src="${escapeHtml(
        src
      )}"/></video>`;
    }
    case "input":
      return `<label class="${cls}" style="${styleInline}">${escapeHtml(
        props.label || ""
      )}<input type="${escapeHtml(props.inputType || "text")}" placeholder="${escapeHtml(
        props.placeholder || ""
      )}"/></label>`;
    case "tabs": {
      const tabs = props.tabs || [];
      const idSafe = el.id.replace(/[^a-z0-9]/gi, "");
      const btns = tabs
        .map(
          (t, i) =>
            `<button class="tab-btn ${i === 0 ? "active" : ""}" data-tab="${idSafe}-${i}">${escapeHtml(
              t.label
            )}</button>`
        )
        .join("");
      const panels = tabs
        .map((t, i) => {
          const content = Array.isArray(t.content)
            ? t.content.map((c) => renderElement(c, elementsMap)).join("")
            : escapeHtml(t.content);
          return `<div class="tab-panel ${i === 0 ? "active" : ""}" id="${idSafe}-${i}">${content}</div>`;
        })
        .join("");
      return `<div class="tabs-wrapper ${cls}" style="${styleInline}"><div class="tabs">${btns}</div><div class="mt-3">${panels}</div></div>`;
    }
    case "container": {
      const layout = props.layout || "column";
      const layoutClass =
        layout === "row" ? "row" : layout === "grid" ? "grid" : "col";
      const childHTML = children
        .map((c) => renderElement(elementsMap[c], elementsMap))
        .join("");
      return `<div class="${layoutClass} ${cls}" style="${styleInline}">${childHTML}</div>`;
    }
    default:
      return `<div class="card">Unknown element: ${escapeHtml(type)}</div>`;
  }
}

// --- Build tree and render ---
function buildTreeAndRender(elements = []) {
  const map = {};
  elements.forEach((el) => (map[el.id] = el));
  const childIds = new Set();
  elements.forEach((el) => (el.children || []).forEach((c) => childIds.add(c)));
  const roots = elements.filter((el) => !childIds.has(el.id));
  const html = roots.map((el) => renderElement(el, map)).join("\n");
  return { html, map };
}

// --- Generate full HTML page ---
export function generatePageFile(elements = [], { title = "Exported Page" } = {}) {
  const { html } = buildTreeAndRender(elements);
  const js = `(function(){document.querySelectorAll('.tabs-wrapper').forEach(wrapper=>{wrapper.querySelectorAll('.tab-btn').forEach(btn=>{btn.addEventListener('click',()=>{wrapper.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const id=btn.dataset.tab;wrapper.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));const panel=wrapper.querySelector('#'+id);if(panel)panel.classList.add('active');});});});})();`;
  const fullHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${escapeHtml(
    title
  )}</title><style>${DEFAULT_CSS}</style></head><body><div class="container">${html}</div><script>${js}</script></body></html>`;
  return { fullHtml };
}

// --- Helpers for download and embeds ---
export function downloadFile(filename, content, type = "text/html") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function createIframeEmbed(fullHtml) {
  const escaped = fullHtml.replace(/"/g, "&quot;").replace(/\n/g, "");
  return `<iframe srcdoc="${escaped}" style="width:100%;height:600px;border:0;"></iframe>`;
}

export function createScriptEmbed(fullHtml) {
  const escaped = JSON.stringify(fullHtml);
  return `<div id="exported-page"></div>
<script>(function(){document.getElementById('exported-page').innerHTML=${escaped};})();</script>`;
}
