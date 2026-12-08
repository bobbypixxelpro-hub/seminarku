import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { b as blogPosts, $ as $$MainLayout } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Blog = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Blog;
  const q = (Astro2.url.searchParams.get("q") ?? "").trim();
  const qLower = q.toLowerCase();
  const posts = qLower ? blogPosts.filter(
    (post) => post.title.toLowerCase().includes(qLower) || post.excerpt.toLowerCase().includes(qLower) || post.category.toLowerCase().includes(qLower)
  ) : blogPosts;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Blog & Panduan Pengadaan \u2014 SeminarKu" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-page-header"> <div class="container-xl"> <span class="sk-section-tag">ARTIKEL &amp; WAWASAN B2B</span> <h1 class="h2 fw-bold text-white mb-2">Blog &amp; Panduan Pengadaan Seminar Kit</h1> <p class="text-light-muted mb-0">Tips memilih merchandise event, dokumen SPK/PPN, dan inspirasi corporate gift untuk perusahaan Anda.</p> </div> </section> <section class="sk-section-navy py-5"> <div class="container-xl"> <form method="GET" action="/blog" class="sk-navy-card mb-4"> <div class="row g-2 align-items-center"> <div class="col-md-9"> <input type="text" name="q"${addAttribute(q, "value")} class="form-control" placeholder="Cari artikel (contoh: Tumbler, PPN, Tas Seminar, Welcome Kit)..."> </div> <div class="col-md-3 d-flex gap-2"> <button type="submit" class="btn sk-btn-gold flex-grow-1">Cari Artikel</button> ${q && renderTemplate`<a href="/blog" class="btn sk-btn-outline">Reset</a>`} </div> </div> </form> ${posts.length === 0 ? renderTemplate`<div class="sk-navy-card text-center py-5"> <h2 class="h5 fw-bold text-white mb-2">Artikel Tidak Ditemukan</h2> <a href="/blog" class="btn sk-btn-gold mt-2">Tampilkan Semua Artikel</a> </div>` : renderTemplate`<div class="row g-4"> ${posts.map((post) => renderTemplate`<div class="col-md-6"> <article class="sk-portfolio-card"> <img${addAttribute(post.image || "/assets/img/kit-eksklusif.svg", "src")}${addAttribute(post.title, "alt")} class="sk-portfolio-img"> <div class="p-4 d-flex flex-column flex-grow-1"> <div class="d-flex justify-content-between align-items-center mb-2"> <span class="sk-cat-pill">${post.category}</span> <span class="small text-light-muted">${post.read_time}</span> </div> <h2 class="h5 fw-bold text-white mb-2">${post.title}</h2> <p class="small text-light-muted mb-3">${post.excerpt}</p> <details class="mt-auto"> <summary class="btn btn-sm sk-btn-outline">Baca Artikel Lengkap</summary> <div class="mt-3 pt-3 border-top border-secondary-subtle small text-light-muted" style="line-height: 1.7;"> ${String(post.content).split("\n").map((line) => renderTemplate`<p class="mb-2">${line}</p>`)} <a href="/minta-penawaran" class="btn btn-sm sk-btn-gold mt-2">Konsultasikan Kebutuhan Anda</a> </div> </details> </div> </article> </div>`)} </div>`} </div> </section> ` })}`;
}, "D:/furniture/src/pages/blog.astro", void 0);

const $$file = "D:/furniture/src/pages/blog.astro";
const $$url = "/blog";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Blog,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
