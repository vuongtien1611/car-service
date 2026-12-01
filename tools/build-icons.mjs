/**
 * build-icons.mjs — sinh js/icons.js từ các tệp SVG Lucide trong assets/icons/.
 *
 * Thêm icon mới:
 *   1. Chép tệp .svg nguyên bản của Lucide (https://lucide.dev/icons/) vào assets/icons/
 *   2. Chạy:  node tools/build-icons.mjs
 *   3. Dùng:  <span data-icon="ten-icon"></span>  hoặc  Icons.svg("ten-icon")
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "assets", "icons");
const SHAPES = new Set(["path", "circle", "rect", "line", "polyline", "polygon", "ellipse"]);
const ATTRS = new Set(["d", "cx", "cy", "r", "rx", "ry", "x", "y", "x1", "y1", "x2", "y2", "width", "height", "points", "fill"]);

/* Tên theo ý nghĩa dùng trong code → tên chính thức của Lucide */
const ALIAS = {
  pin: "map-pin", car: "car-front", user: "user-round", bag: "shopping-bag",
  compare: "arrow-left-right", down: "chevron-down", left: "chevron-left", right: "chevron-right",
  arrow: "arrow-right", close: "x", shield: "shield-check", badge: "award",
  calendar: "calendar-days", alert: "circle-alert", zoom: "zoom-in", refresh: "refresh-cw",
  grid: "layout-grid", box: "package", filter: "list-filter"
};

let version = "";
const nodes = {};
for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".svg")).sort()) {
  const source = fs.readFileSync(path.join(dir, file), "utf8");
  version ||= (/lucide-static v([\d.]+)/.exec(source) || [])[1] || "";
  const inner = (/<svg\b[^>]*>([\s\S]*)<\/svg>/.exec(source) || [])[1];
  if (inner === undefined) throw new Error(`${file}: không đọc được thẻ <svg>`);
  const shapes = [...inner.matchAll(/<([a-z]+)\b([^>]*?)\/>/g)];
  if (inner.replace(/<[a-z]+\b[^>]*?\/>/g, "").trim()) throw new Error(`${file}: có nội dung ngoài các hình đơn`);
  nodes[file.slice(0, -4)] = shapes.map(([, tag, raw]) => {
    if (!SHAPES.has(tag)) throw new Error(`${file}: thẻ không cho phép <${tag}>`);
    const attrs = [...raw.matchAll(/([a-zA-Z0-9-]+)="([^"<>]*)"/g)];
    for (const [, name] of attrs) if (!ATTRS.has(name)) throw new Error(`${file}: thuộc tính không cho phép "${name}"`);
    return `<${tag} ${attrs.map(([, n, v]) => `${n}="${v}"`).join(" ")}/>`;
  }).join("");
}
for (const [alias, name] of Object.entries(ALIAS)) {
  if (!nodes[name]) throw new Error(`Tên gọi "${alias}" trỏ tới icon chưa có: ${name}.svg`);
}

const out = `/**
 * icons.js — TỆP SINH TỰ ĐỘNG bởi tools/build-icons.mjs, không sửa tay.
 * Bộ icon duy nhất của website: Lucide v${version} (giấy phép ISC, xem assets/icons/LICENSE).
 */
const Icons = (() => {
  const NODES = ${JSON.stringify(nodes, null, 2).replace(/\n/g, "\n  ")};
  const ALIAS = ${JSON.stringify(ALIAS)};
  /* Lớp phụ mà CSS và hiệu ứng đang dựa vào */
  const EXTRA = { "arrow-right": "ic-go", heart: "ic-heart" };

  const resolve = name => ALIAS[name] || name;
  const has = name => Object.prototype.hasOwnProperty.call(NODES, resolve(name));

  /**
   * Trả về chuỗi <svg> của một icon.
   * @param {string} name  tên Lucide hoặc tên theo ý nghĩa
   * @param {{size?: "xs"|"sm"|"md"|"lg"|"xl"|"2xl", cls?: string, label?: string}} [options]
   */
  function svg(name, { size, cls = "", label } = {}) {
    if (!has(name)) {
      console.warn(\`Icons: không có icon "\${name}"\`);
      return "";
    }
    const id = resolve(name);
    const classes = ["ic", \`ic-\${id}\`, EXTRA[id], size && \`ic-\${size}\`, cls].filter(Boolean).join(" ");
    const a11y = label ? \`role="img" aria-label="\${label.replace(/"/g, "&quot;")}"\` : 'aria-hidden="true" focusable="false"';
    return \`<svg class="\${classes}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" \${a11y}>\${NODES[id]}</svg>\`;
  }

  /** Thay <span data-icon="ten" data-size="sm" class="..."></span> bằng SVG */
  function hydrate(scope = document) {
    scope.querySelectorAll("[data-icon]").forEach(el => {
      el.outerHTML = svg(el.dataset.icon, { size: el.dataset.size, cls: el.className, label: el.getAttribute("aria-label") || undefined });
    });
  }

  /** Bảng tra nhanh: ICONS.cart, ICONS["package-check"]… */
  function map() {
    const table = {};
    [...Object.keys(NODES), ...Object.keys(ALIAS)].forEach(name => { table[name] = svg(name); });
    return table;
  }

  return { svg, hydrate, has, map, nodes: NODES, version: "${version}" };
})();

const ICONS = Icons.map();
window.Icons = Icons;
window.ICONS = ICONS;
`;
fs.writeFileSync(path.join(root, "js", "icons.js"), out, "utf8");
console.log(`js/icons.js: ${Object.keys(nodes).length} icon, Lucide v${version}`);
