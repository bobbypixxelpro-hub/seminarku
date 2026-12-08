import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { $ as $$MainLayout } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$404 = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$404;
  Astro2.response.status = 404;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Halaman Tidak Ditemukan \u2014 SeminarKu" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-section-navy py-5" style="padding-top: 150px !important;"> <div class="container-xl text-center py-5"> <span class="sk-cat-pill mb-3 d-inline-block">404</span> <h1 class="display-5 fw-bold text-white mb-3">Halaman Tidak Ditemukan</h1> <p class="text-light-muted mb-4">Maaf, halaman atau produk yang Anda cari tidak tersedia.</p> <div class="d-flex justify-content-center gap-3 flex-wrap"> <a href="/" class="btn sk-btn-gold">Kembali ke Beranda</a> <a href="/produk" class="btn sk-btn-outline">Lihat Katalog Produk</a> </div> </div> </section> ` })}`;
}, "D:/furniture/src/pages/404.astro", void 0);

const $$file = "D:/furniture/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$404,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
