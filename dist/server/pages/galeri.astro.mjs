import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { p as portfolioItems, $ as $$MainLayout } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Galeri = createComponent(($$result, $$props, $$slots) => {
  const tabs = ["Semua", ...Array.from(new Set(portfolioItems.map((i) => i.category)))];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Galeri Produk & Dokumentasi \u2014 SeminarKu" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-page-header"> <div class="container-xl"> <span class="sk-section-tag">DOKUMENTASI PRODUKSI</span> <h1 class="h2 fw-bold text-white mb-2">Galeri Produk &amp; Dokumentasi</h1> <p class="text-light-muted mb-0">Dokumentasi pengerjaan seminar kit, corporate gift, dan suvenir instansi untuk berbagai proyek di Indonesia.</p> </div> </section> <section class="sk-section-navy py-5"> <div class="container-xl"> <div class="sk-filter-pills mb-4"> ${tabs.map((tab, idx) => renderTemplate`<button type="button"${addAttribute(`sk-filter-pill ${idx === 0 ? "active" : ""}`, "class")}${addAttribute(idx === 0 ? "all" : tab, "data-portfolio-filter")}> ${tab} </button>`)} </div> <div class="row g-4 mb-5"> ${portfolioItems.map((item) => renderTemplate`<div class="col-sm-6 col-lg-4" data-portfolio-card${addAttribute(item.category, "data-portfolio-cat")}> <div class="sk-portfolio-card"> <img${addAttribute(item.image || "/assets/img/kit-eksklusif.svg", "src")}${addAttribute(item.title, "alt")} class="sk-portfolio-img"> <div class="p-3"> <span class="sk-cat-pill mb-2 d-inline-block">${item.category}</span> <h2 class="h6 fw-bold text-white mb-1">${item.title}</h2> <p class="small text-light-muted mb-0">${item.client_name} &bull; ${item.tag_3 || item.tag_2}</p> </div> </div> </div>`)} </div> <div class="sk-cta-strip d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3"> <div> <h2 class="h5 fw-bold text-white mb-1">Butuh Sampel Mockup 3D atau Penawaran Harga Resmi?</h2> <p class="small text-light-muted mb-0">Kirim logo instansi Anda dan dapatkan preview visual produk secara gratis.</p> </div> <a href="/minta-penawaran" class="btn sk-btn-gold flex-shrink-0">Minta Mockup &amp; Penawaran</a> </div> </div> </section> ` })}`;
}, "D:/furniture/src/pages/galeri.astro", void 0);

const $$file = "D:/furniture/src/pages/galeri.astro";
const $$url = "/galeri";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Galeri,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
