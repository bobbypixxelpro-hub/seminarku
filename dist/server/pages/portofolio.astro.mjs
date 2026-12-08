import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { p as portfolioItems, $ as $$MainLayout } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Portofolio = createComponent(($$result, $$props, $$slots) => {
  const tabs = ["Semua", ...Array.from(new Set(portfolioItems.map((i) => i.category)))];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Portofolio Pengadaan B2B \u2014 SeminarKu" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-page-header"> <div class="container-xl"> <span class="sk-section-tag">REKAM JEJAK PROYEK</span> <h1 class="h2 fw-bold text-white mb-2">Portofolio Pengadaan B2B</h1> <p class="text-light-muted mb-0">Lebih dari 500 proyek pengadaan seminar kit, merchandise, dan corporate gift untuk berbagai instansi di Indonesia.</p> </div> </section> <section class="sk-section-navy py-5"> <div class="container-xl"> <div class="row g-3 mb-5"> <div class="col-6 col-md-3"><div class="sk-metric-card text-center"><strong class="fs-2" style="color: var(--accent-bright);">500+</strong><div class="small text-light-muted">Proyek Selesai</div></div></div> <div class="col-6 col-md-3"><div class="sk-metric-card text-center"><strong class="fs-2" style="color: var(--accent-bright);">100k+</strong><div class="small text-light-muted">Unit Diproduksi</div></div></div> <div class="col-6 col-md-3"><div class="sk-metric-card text-center"><strong class="fs-2" style="color: var(--accent-bright);">99%</strong><div class="small text-light-muted">Kepuasan Klien</div></div></div> <div class="col-6 col-md-3"><div class="sk-metric-card text-center"><strong class="fs-2" style="color: var(--accent-bright);">50+</strong><div class="small text-light-muted">Kota Pengiriman</div></div></div> </div> <div class="sk-filter-pills mb-4"> ${tabs.map((tab, idx) => renderTemplate`<button type="button"${addAttribute(`sk-filter-pill ${idx === 0 ? "active" : ""}`, "class")}${addAttribute(idx === 0 ? "all" : tab, "data-portfolio-filter")}> ${tab} </button>`)} </div> <div class="row g-4 mb-5"> ${portfolioItems.map((item) => renderTemplate`<div class="col-md-6 col-lg-4" data-portfolio-card${addAttribute(item.category, "data-portfolio-cat")}> <article class="sk-portfolio-card"> <img${addAttribute(item.image || "/assets/img/kit-eksklusif.svg", "src")}${addAttribute(item.title, "alt")} class="sk-portfolio-img"> <div class="p-4 d-flex flex-column flex-grow-1"> <div class="d-flex justify-content-between align-items-center mb-2"> <span class="sk-cat-pill">${item.category}</span> <span class="small fw-bold" style="color: var(--accent-bright);">★ ${item.rating}</span> </div> <h2 class="h6 fw-bold text-white mb-2">${item.title}</h2> <p class="small text-light-muted mb-3 flex-grow-1">${item.summary}</p> <div class="d-flex flex-wrap gap-1 mb-3"> ${item.tag_1 && renderTemplate`<span class="sk-spec-tag">${item.tag_1}</span>`} ${item.tag_2 && renderTemplate`<span class="sk-spec-tag">${item.tag_2}</span>`} ${item.tag_3 && renderTemplate`<span class="sk-spec-tag">${item.tag_3}</span>`} </div> <div class="d-flex justify-content-between align-items-center pt-2 border-top border-secondary-subtle"> <span class="small text-light-muted">${item.client_name}</span> <a${addAttribute(`/minta-penawaran?paket=${encodeURIComponent(item.title)}`, "href")} class="btn btn-sm sk-btn-gold">Pesan Serupa</a> </div> </div> </article> </div>`)} </div> <div class="sk-cta-strip d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3"> <div> <h2 class="h5 fw-bold text-white mb-1">Jelajahi Pilihan Produk &amp; Paket Souvenir Lengkap</h2> <p class="small text-light-muted mb-0">Lihat detail material, minimal order, dan metode cetak setiap produk custom kami.</p> </div> <a href="/produk" class="btn sk-btn-gold">Buka Katalog Produk</a> </div> </div> </section> ` })}`;
}, "D:/furniture/src/pages/portofolio.astro", void 0);

const $$file = "D:/furniture/src/pages/portofolio.astro";
const $$url = "/portofolio";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Portofolio,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
