import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { g as getProductsWithCategory, $ as $$MainLayout, a as productCategories, f as formatRupiah } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const q = (Astro2.url.searchParams.get("q") ?? "").trim();
  const qLower = q.toLowerCase();
  const catSlug = (Astro2.url.searchParams.get("kategori") ?? "").trim();
  const products = getProductsWithCategory().filter((p) => {
    if (catSlug && p.category_slug !== catSlug) return false;
    if (qLower) {
      const match = p.name.toLowerCase().includes(qLower) || p.summary.toLowerCase().includes(qLower) || p.material.toLowerCase().includes(qLower);
      if (!match) return false;
    }
    return true;
  });
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Katalog Produk & Souvenir Kantor Lengkap \u2014 SeminarKu" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-page-header"> <div class="container-xl"> <span class="sk-section-tag">PRODUK CUSTOM B2B</span> <h1 class="h2 fw-bold text-white mb-2">Katalog Produk &amp; Souvenir Kantor Lengkap</h1> <p class="text-light-muted mb-0">Temukan paket seminar kit, tumbler SUS304, lanyard, tote bag kanvas, corporate gift, dan hampers custom logo perusahaan.</p> </div> </section> <section class="sk-section-navy py-5"> <div class="container-xl"> <form method="GET" action="/produk" class="sk-navy-card mb-4"> <div class="row g-3 align-items-end"> <div class="col-md-5"> <label for="prod-q" class="form-label small fw-semibold text-white">Cari Produk / Material</label> <input type="text" id="prod-q" name="q"${addAttribute(q, "value")} class="form-control" placeholder="Contoh: Tumbler, Kanvas, Corporate Gift..."> </div> <div class="col-md-4"> <label for="prod-cat" class="form-label small fw-semibold text-white">Kategori Produk</label> <select id="prod-cat" name="kategori" class="form-select"> <option value="">Semua Kategori</option> ${productCategories.map((cat) => renderTemplate`<option${addAttribute(cat.slug, "value")}${addAttribute(catSlug === cat.slug, "selected")}>${cat.name}</option>`)} </select> </div> <div class="col-md-3 d-flex gap-2"> <button type="submit" class="btn sk-btn-gold flex-grow-1">Cari Produk</button> <a href="/produk" class="btn sk-btn-outline">Reset</a> </div> </div> </form> <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4"> <p class="small text-light-muted mb-0">Menampilkan <strong>${products.length}</strong> produk custom tersedia.</p> <span class="sk-cat-pill">Tersimpan di browser: <strong id="savedCountBadge">0</strong> item</span> </div> ${products.length === 0 ? renderTemplate`<div class="sk-navy-card text-center py-5"> <h2 class="h5 fw-bold text-white mb-2">Produk Tidak Ditemukan</h2> <p class="text-light-muted mb-3">Coba kata kunci lain atau tampilkan semua kategori produk.</p> <a href="/produk" class="btn sk-btn-gold">Tampilkan Semua Produk</a> </div>` : renderTemplate`<div class="row g-4"> ${products.map((p) => renderTemplate`<div class="col-md-6 col-lg-4"> <article class="sk-portfolio-card"> <div class="position-relative"> <img${addAttribute(p.image || "/assets/img/kit-eksklusif.svg", "src")}${addAttribute(p.name, "alt")} class="sk-portfolio-img"> ${Number(p.is_popular) === 1 && renderTemplate`<span class="sk-popular-badge position-absolute" style="top: 12px; left: 12px;">POPULER</span>`} </div> <div class="p-4 d-flex flex-column flex-grow-1"> <div class="d-flex justify-content-between align-items-center mb-2 gap-2"> <span class="sk-cat-pill">${p.category_name}</span> <span class="small fw-bold" style="color: var(--accent-bright);">Mulai ${formatRupiah(p.price_start)}</span> </div> <h2 class="h6 fw-bold text-white mb-2"> <a${addAttribute(`/produk/${p.slug}`, "href")} class="text-white text-decoration-none">${p.name}</a> </h2> <p class="small text-light-muted mb-3 flex-grow-1">${p.summary}</p> <div class="d-flex flex-wrap gap-1 mb-3"> <span class="sk-spec-tag">MOQ ${p.moq}</span> <span class="sk-spec-tag">${p.lead_time}</span> </div> <div class="d-flex justify-content-between align-items-center gap-2 pt-3 border-top border-secondary-subtle"> <button type="button" class="sk-bookmark-btn"${addAttribute(p.slug, "data-bookmark-slug")}${addAttribute(p.name, "data-bookmark-title")}${addAttribute(`Simpan ${p.name}`, "aria-label")}> <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1z"></path> </svg> </button> <div class="d-flex gap-2"> <a${addAttribute(`/produk/${p.slug}`, "href")} class="btn btn-sm sk-btn-outline">Detail</a> <a${addAttribute(`/minta-penawaran?paket=${encodeURIComponent(p.name)}`, "href")} class="btn btn-sm sk-btn-gold">Penawaran</a> </div> </div> </div> </article> </div>`)} </div>`} </div> </section> ` })}`;
}, "D:/furniture/src/pages/produk/index.astro", void 0);

const $$file = "D:/furniture/src/pages/produk/index.astro";
const $$url = "/produk";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
