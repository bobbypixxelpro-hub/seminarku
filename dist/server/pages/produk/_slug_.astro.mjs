import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { g as getProductsWithCategory, $ as $$MainLayout, f as formatRupiah } from '../../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$slug = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug = "" } = Astro2.params;
  const allProducts = getProductsWithCategory();
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) {
    return Astro2.redirect("/404");
  }
  const related = allProducts.filter((p) => p.id !== product.id).sort((a, b) => {
    const aSame = a.category_id === product.category_id ? 0 : 1;
    const bSame = b.category_id === product.category_id ? 0 : 1;
    return aSame - bSame || a.id - b.id;
  }).slice(0, 3);
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": `${product.name} \u2014 SeminarKu` }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-page-header"> <div class="container-xl"> <nav aria-label="Breadcrumb" class="mb-2"> <ol class="breadcrumb mb-0 small"> <li class="breadcrumb-item"><a href="/" class="text-decoration-none" style="color: var(--accent-bright);">Beranda</a></li> <li class="breadcrumb-item"><a href="/produk" class="text-decoration-none" style="color: var(--accent-bright);">Produk</a></li> <li class="breadcrumb-item active text-white" aria-current="page">${product.category_name}</li> </ol> </nav> <div class="d-flex flex-wrap gap-2 mb-2"> <span class="sk-cat-pill">${product.category_name}</span> ${Number(product.is_popular) === 1 && renderTemplate`<span class="sk-popular-badge">POPULER</span>`} </div> <h1 class="h2 fw-bold text-white mb-0">${product.name}</h1> </div> </section> <section class="sk-section-navy py-5"> <div class="container-xl"> <div class="row g-4"> <div class="col-lg-8"> <div class="sk-hero-showcase mb-4"> <img${addAttribute(product.image || "/assets/img/kit-eksklusif.svg", "src")}${addAttribute(product.name, "alt")}> </div> <div class="sk-navy-card mb-4"> <h2 class="h5 fw-bold text-white mb-3">Deskripsi &amp; Keunggulan Produk</h2> <p class="text-light-muted mb-3" style="line-height: 1.75;">${product.description}</p> <ul class="sk-check-list small text-light-muted"> <li>Gratis preview desain &amp; mockup 3D logo instansi sebelum produksi.</li> <li>Tersedia opsi pembuatan sampel fisik (dummy) untuk verifikasi material.</li> <li>Mendukung pembayaran SPK/PO serta penerbitan Faktur Pajak PPN 11%.</li> </ul> </div> </div> <div class="col-lg-4"> <div class="sk-navy-card sticky-top sk-sidebar-card" style="top: 104px;"> <h2 class="h5 fw-bold text-white mb-3">Spesifikasi Pengadaan</h2> <div class="d-flex flex-column gap-3 mb-4 small"> <div class="pb-2 border-bottom border-secondary-subtle"> <div class="text-light-muted">Estimasi Harga Mulai</div> <strong class="fs-4" style="color: var(--accent-bright);">${formatRupiah(product.price_start)} / unit</strong> </div> <div class="pb-2 border-bottom border-secondary-subtle"> <div class="text-light-muted">Minimal Pemesanan (MOQ)</div> <strong class="text-white">${product.moq} Paket / Unit</strong> </div> <div class="pb-2 border-bottom border-secondary-subtle"> <div class="text-light-muted">Pilihan Material</div> <strong class="text-white">${product.material}</strong> </div> <div class="pb-2 border-bottom border-secondary-subtle"> <div class="text-light-muted">Metode Cetak Branding</div> <strong class="text-white">${product.print_method}</strong> </div> <div> <div class="text-light-muted">Estimasi Produksi</div> <strong class="text-white">${product.lead_time}</strong> </div> </div> <div class="d-grid gap-2"> <a${addAttribute(`/minta-penawaran?paket=${encodeURIComponent(product.name)}`, "href")} class="btn sk-btn-gold py-2">
Minta Penawaran Produk Ini
</a> <button type="button" class="btn sk-btn-outline" data-share-url>
Salin Tautan Produk
</button> <a href="/produk" class="btn btn-sm btn-outline-light rounded-pill">
&larr; Kembali ke Katalog
</a> </div> </div> </div> </div> ${related.length > 0 && renderTemplate`<div class="mt-5 pt-4 border-top border-secondary-subtle"> <h2 class="h4 fw-bold text-white mb-4">Produk Custom Lainnya</h2> <div class="row g-4"> ${related.map((rel) => renderTemplate`<div class="col-md-4"> <div class="sk-navy-card h-100 d-flex flex-column"> <span class="sk-cat-pill mb-2 align-self-start">${rel.category_name}</span> <h3 class="h6 fw-bold text-white mb-2">${rel.name}</h3> <p class="small text-light-muted flex-grow-1 mb-3">Mulai ${formatRupiah(rel.price_start)} &bull; MOQ ${rel.moq}</p> <a${addAttribute(`/produk/${rel.slug}`, "href")} class="btn btn-sm sk-btn-outline align-self-start">Lihat Spesifikasi</a> </div> </div>`)} </div> </div>`} </div> </section> ` })}`;
}, "D:/furniture/src/pages/produk/[slug].astro", void 0);

const $$file = "D:/furniture/src/pages/produk/[slug].astro";
const $$url = "/produk/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
