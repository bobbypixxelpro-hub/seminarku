import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { $ as $$MainLayout } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Layanan = createComponent(($$result, $$props, $$slots) => {
  const layananList = [
    { code: "01", title: "Paket Seminar Kit Custom", slug: "seminar-kit", desc: "Rangkaian tas seminar, agenda, pulpen, lanyard, dan tumbler disesuaikan tema serta pagu anggaran acara." },
    { code: "02", title: "Corporate Gift & VIP Box", slug: "corporate-gift", desc: "Set hadiah direksi dan pembicara dalam hardbox eksklusif dengan laser grafir & hot foil logo." },
    { code: "03", title: "Merchandise Promosi Event", slug: "merchandise", desc: "Kaos, tote bag kanvas, topi, dan pouch untuk pameran, gathering, hingga dies natalis kampus." },
    { code: "04", title: "Souvenir Kantor & Instansi", slug: "souvenir", desc: "Plakat akrilik/kayu, mug keramik, dan perlengkapan kerja berbranding untuk kunjungan dinas maupun wisuda." },
    { code: "05", title: "Employee Welcome Kit", slug: "souvenir", desc: "Onboarding box karyawan baru siap kirim ke alamat kantor atau langsung ke rumah karyawan WFH." },
    { code: "06", title: "Custom Hampers & Gift Box", slug: "hampers", desc: "Bingkisan hari raya, akhir tahun, dan apresiasi mitra bisnis dengan kartu ucapan personal." }
  ];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Layanan Pengadaan B2B \u2014 SeminarKu" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-page-header"> <div class="container-xl"> <span class="sk-section-tag">LAYANAN KAMI</span> <h1 class="h2 fw-bold text-white mb-2">Layanan Pengadaan &amp; Manufaktur B2B</h1> <p class="text-light-muted mb-0">Solusi satu pintu dari konsultasi produk, pembuatan mockup 3D, produksi massal, hingga pengiriman seluruh Indonesia.</p> </div> </section> <section class="sk-section-navy py-5"> <div class="container-xl"> <div class="row g-4 mb-5"> ${layananList.map((item) => renderTemplate`<div class="col-md-6 col-lg-4"> <div class="sk-navy-card h-100 d-flex flex-column"> <div class="sk-icon-ring mb-3">${item.code}</div> <h3 class="h5 fw-bold text-white mb-2">${item.title}</h3> <p class="small text-light-muted mb-4 flex-grow-1">${item.desc}</p> <div class="d-flex gap-2"> <a${addAttribute(`/produk?kategori=${item.slug}`, "href")} class="btn btn-sm sk-btn-outline">Katalog Item</a> <a${addAttribute(`/minta-penawaran?paket=${encodeURIComponent(item.title)}`, "href")} class="btn btn-sm sk-btn-gold">Minta Penawaran</a> </div> </div> </div>`)} </div> <div class="sk-cta-strip d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3"> <div> <h2 class="h4 fw-bold text-white mb-1">Siap Memulai Pengadaan dengan Dukungan SPK &amp; PPN 11%?</h2> <p class="small text-light-muted mb-0">Unduh katalog lengkap atau langsung ajukan permintaan penawaran harga resmi (SPH).</p> </div> <div class="d-flex flex-wrap gap-2"> <a href="/katalog" class="btn sk-btn-hero-outline">Lihat Katalog 2026</a> <a href="/minta-penawaran" class="btn sk-btn-gold">Form Penawaran (RFQ)</a> </div> </div> </div> </section> ` })}`;
}, "D:/furniture/src/pages/layanan.astro", void 0);

const $$file = "D:/furniture/src/pages/layanan.astro";
const $$url = "/layanan";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Layanan,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
