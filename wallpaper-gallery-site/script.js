
const i18n = {
  en: {
    title: "Mobile Wallpaper Free Download",
    sub: "A simple gallery for quick preview and one-click downloads.",
    featured: "Featured Mobile Wallpapers",
    footer: "© 2025 Wallpaper Gallery. A tiny demo for multi-language wallpaper downloads.",
    download: "Download"
  },
  zh: {
    title: "手机壁纸免费下载",
    sub: "简单直观的画廊，快速预览，一键保存。",
    featured: "精选手机壁纸",
    footer: "© 2025 壁纸画廊。一个支持多语言与一键下载的小示例。",
    download: "下载"
  },
  ja: {
    title: "スマホ壁紙を無料ダウンロード",
    sub: "シンプルなギャラリーで素早くプレビュー、ワンクリック保存。",
    featured: "注目のスマホ壁紙",
    footer: "© 2025 Wallpaper Gallery。多言語＆ワンクリックダウンロードの小さなデモ。",
    download: "ダウンロード"
  }
};
const langBtns = document.querySelectorAll(".lang-btn");
const t = (k) => i18n[state.lang][k];
const state = {
  lang: localStorage.getItem("lang") || (navigator.language.startsWith("zh") ? "zh" : "en"),
  wallpapers: []
};
function setLang(l) {
  state.lang = l;
  localStorage.setItem("lang", l);
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang===l));
  document.getElementById("t-title").textContent = t("title");
  document.getElementById("t-sub").textContent = t("sub");
  document.getElementById("t-featured").textContent = t("featured");
  document.getElementById("t-footer").textContent = t("footer");
  render();
}
async function loadWallpapers() {
  const res = await fetch("wallpapers.json");
  state.wallpapers = await res.json();
  render();
}
function render() {
  const wrap = document.getElementById("gallery");
  wrap.innerHTML = "";
  const tpl = document.getElementById("card-tpl");
  state.wallpapers.forEach(item => {
    const node = tpl.content.cloneNode(true);
    const img = node.querySelector(".thumb");
    const title = node.querySelector(".card-title");
    const a = node.querySelector(".btn");
    img.src = item.src;
    img.alt = (item.title?.[state.lang] || item.title?.en || "Wallpaper");
    title.textContent = item.title?.[state.lang] || item.title?.en || "Wallpaper";
    a.href = item.src;
    a.textContent = t("download");
    wrap.appendChild(node);
  });
}
langBtns.forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
setLang(state.lang);
loadWallpapers();
