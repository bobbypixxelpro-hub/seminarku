import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { $ as $$MainLayout, p as portfolioItems } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const services = [
    {
      title: "Paket Seminar Kit Eksklusif",
      slug: "seminar-kit",
      popular: true,
      badge: "01",
      desc: "Kombinasi tas seminar, notebook emboss, pulpen grafir, lanyard, dan tumbler custom siap bagi untuk simposium & diklat."
    },
    {
      title: "Merchandise Promosi & Event",
      slug: "merchandise",
      popular: false,
      badge: "02",
      desc: "Tote bag, kaos event, topi, string bag, dan aksesori branding berdaya tarik tinggi untuk pameran maupun campus fair."
    },
    {
      title: "Premium Corporate Gift",
      slug: "corporate-gift",
      popular: false,
      badge: "03",
      desc: "Gift set VIP dalam hardbox magnet mewah berisi tumbler LED, agenda kulit, pulpen metal, dan tech gift berlogo."
    },
    {
      title: "Souvenir Kantor & Perusahaan",
      slug: "souvenir",
      popular: false,
      badge: "04",
      desc: "Souvenir instansi, plakat kunjungan dinas, mug, dan perlengkapan kerja berbranding untuk memperkuat citra korporasi."
    },
    {
      title: "Employee Welcome Kit",
      slug: "souvenir",
      popular: false,
      badge: "05",
      desc: "Paket onboarding karyawan baru berisi apparel, ID lanyard, tumbler meja, dan welcome card dalam box custom."
    },
    {
      title: "Custom Hampers & Gift Box",
      slug: "hampers",
      popular: false,
      badge: "06",
      desc: "Bingkisan hari raya, apresiasi klien, dan hampers akhir tahun dengan kurasi isi eksklusif serta pita sablon logo."
    }
  ];
  const portfolioTabs = [
    "Semua",
    "Seminar Kit",
    "Tas & Konveksi",
    "Wisuda & Plakat",
    "Corporate Gift",
    "Merchandise",
    "Hampers",
    "Tumbler Custom"
  ];
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Bagian Humas & Protokol Pemerintah Kota",
      quote: "Pengadaan 500 paket seminar kit simposium berjalan sangat rapi. Mockup 3D sesuai hasil jadi, dokumen SPK dan faktur pajak lengkap, pengiriman pun tiba tepat waktu."
    },
    {
      name: "Siska Amelia",
      role: "Procurement Officer Perusahaan BUMN",
      quote: "Sangat terbantu dengan fasilitas sampel dummy sebelum produksi massal. Kualitas jahitan tas laptop dan laser grafir tumbler SUS304 memuaskan jajaran direksi."
    },
    {
      name: "Dewi Lestari",
      role: "Panitia Wisuda & Acara Kampus",
      quote: "Pemesanan 2.500 paket plakat akrilik UV dan tote bag wisuda selesai lebih cepat dari jadwal. Tim sales responsif mendampingi revisi desain hingga tuntas."
    },
    {
      name: "Hendra Wijaya",
      role: "People & Culture Manager Startup Teknologi",
      quote: "Employee Welcome Kit dan Tech Corporate Gift Set kami terlihat sangat premium. Karyawan baru maupun mitra bisnis langsung terkesan saat unboxing."
    },
    {
      name: "Ratna Permata",
      role: "Event Organizer Konferensi Nasional",
      quote: "Sudah lebih dari enam event kami memercayakan lanyard tisu printing, ID card, dan seminar kit di sini. Konsisten presisi dan bebas barang cacat."
    }
  ];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "SeminarKu \u2014 Vendor Seminar Kit, Merchandise & Corporate Gift Custom" }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section id="hero" class="sk-hero"> <div class="container-xl"> <div class="row align-items-center g-4 g-lg-5"> <div class="col-lg-6"> <span class="sk-hero-eyebrow"> <span class="sk-pulse-dot" aria-hidden="true"></span>
SEMINARKU.ID &bull; B2B VENDOR
</span> <h1 class="sk-hero-title">
Vendor Seminar Kit, Merchandise &amp; Corporate Gift Custom Berkualitas
</h1> <p class="sk-hero-subtitle">
Layanan lengkap pembuatan merchandise promosi, souvenir instansi, dan corporate gift custom. Pilihan produk premium, pengerjaan cepat, dukungan faktur PPN, dan siap kirim ke seluruh Indonesia.
</p> <div class="d-flex flex-wrap gap-3 mt-4"> <a href="/minta-penawaran" class="btn sk-btn-gold px-4"> <span>Minta Penawaran</span> <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"></path> </svg> </a> <a href="#services" class="btn sk-btn-hero-outline px-4">Lihat Kategori Produk</a> </div> <div class="row g-3 mt-4"> <div class="col-4"> <div class="sk-stat-chip"> <strong data-count-to="170" data-suffix="+">170+</strong> <span>Perusahaan &amp; Instansi</span> </div> </div> <div class="col-4"> <div class="sk-stat-chip"> <strong data-count-to="4000" data-suffix="+">4.000+</strong> <span>Pesanan Terkirim</span> </div> </div> <div class="col-4"> <div class="sk-stat-chip"> <strong data-count-to="90" data-suffix="+">90+</strong> <span>Pilihan Produk Custom</span> </div> </div> </div> </div> <div class="col-lg-6"> <div class="sk-hero-showcase"> <img src="/assets/img/hero-seminarkit.svg" alt="Seminar Kits, Notebook, Tas dan Tumbler Custom"> </div> </div> </div> </div> </section>  <section id="about" class="sk-section-navy-alt py-5"> <div class="container-xl py-3"> <div class="row align-items-center g-4 g-lg-5"> <div class="col-lg-6" data-reveal> <div class="position-relative"> <div class="sk-hero-showcase"> <img src="/assets/img/about-production.svg" alt="Produksi Seminar Kits & Merchandise Custom"> </div> <div class="mt-3 d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill" style="background: var(--accent-gradient); color: #fff; font-weight: 700; font-size: 13px;"> <span>8+ Tahun Pengalaman Vendor Seminar Kits &amp; B2B</span> </div> </div> </div> <div class="col-lg-6" data-reveal> <span class="sk-section-tag">PROFIL SEMINARKU.ID</span> <h2 class="sk-section-title mb-3">
Mitra Pengadaan Seminar Kit, Souvenir Kantor &amp; Corporate Gift Terpercaya
</h2> <p class="text-light-muted mb-4">
Kami mengintegrasikan produksi konveksi tas, percetakan buku agenda, dan laser grafir tumbler dalam satu atap agar kualitas branding konsisten serta jadwal pengiriman acara Anda selalu terjaga.
</p> <div class="d-flex flex-column gap-3 mb-4"> <div class="sk-highlight-row"> <span class="sk-num-badge">01</span> <div> <h3 class="h6 fw-bold text-white mb-1">Gratis Preview Logo &amp; Mockup 3D</h3> <p class="small text-light-muted mb-0">Tim desainer menyiapkan visual penempatan logo pada produk beserta revisi hingga disetujui.</p> </div> </div> <div class="sk-highlight-row"> <span class="sk-num-badge">02</span> <div> <h3 class="h6 fw-bold text-white mb-1">Dukungan SPK, Termin &amp; Faktur Pajak PPN</h3> <p class="small text-light-muted mb-0">Siap melayani administrasi resmi pengadaan BUMN, universitas, maupun instansi pemerintah.</p> </div> </div> <div class="sk-highlight-row"> <span class="sk-num-badge">03</span> <div> <h3 class="h6 fw-bold text-white mb-1">Pengiriman Tepat Waktu &amp; Garansi Retur QC</h3> <p class="small text-light-muted mb-0">Setiap item melewati inspeksi kualitas 3 tahap dengan jaminan penggantian unit cacat produksi.</p> </div> </div> </div> <a href="/tentang-kami" class="btn sk-btn-gold px-4">Pelajari Lebih Lanjut &rarr;</a> </div> </div> <div class="row g-3 mt-4 pt-3"> <div class="col-md-4" data-reveal> <div class="sk-metric-card text-center"> <strong class="fs-2 fw-bold" style="color: var(--accent-bright);">90+</strong> <div class="small text-light-muted">Pilihan SKU Produk Custom</div> </div> </div> <div class="col-md-4" data-reveal> <div class="sk-metric-card text-center"> <strong class="fs-2 fw-bold" style="color: var(--accent-bright);">170+</strong> <div class="small text-light-muted">Mitra Perusahaan &amp; BUMN</div> </div> </div> <div class="col-md-4" data-reveal> <div class="sk-metric-card text-center"> <strong class="fs-2 fw-bold" style="color: var(--accent-bright);">8+ Tahun</strong> <div class="small text-light-muted">Pengalaman Industri Manufaktur B2B</div> </div> </div> </div> </div> </section>  <section id="services" class="sk-section-navy py-5"> <div class="container-xl py-3"> <div class="text-center mb-5" data-reveal> <span class="sk-section-tag">SOLUSI PENGADAAN B2B</span> <h2 class="sk-section-title">Kategori Layanan Utama Kami</h2> <p class="text-light-muted mx-auto" style="max-width: 640px;">
Pilih paket yang paling sesuai dengan anggaran dan karakter acara instansi atau perusahaan Anda.
</p> </div> <div class="row g-4 mb-5"> ${services.map((srv) => renderTemplate`<div class="col-md-6 col-lg-4" data-reveal> <div class="sk-navy-card h-100 d-flex flex-column"> <div class="d-flex justify-content-between align-items-start mb-3"> <div class="sk-icon-ring">${srv.badge}</div> ${srv.popular && renderTemplate`<span class="sk-popular-badge">POPULER</span>`} </div> <h3 class="h5 fw-bold text-white mb-2">${srv.title}</h3> <p class="small text-light-muted mb-4 flex-grow-1">${srv.desc}</p> <div class="d-flex gap-2"> <a${addAttribute(`/produk?kategori=${srv.slug}`, "href")} class="btn btn-sm sk-btn-outline">Lihat Produk</a> <a${addAttribute(`/minta-penawaran?paket=${encodeURIComponent(srv.title)}`, "href")} class="btn btn-sm sk-btn-gold">Minta Penawaran</a> </div> </div> </div>`)} </div> <div class="sk-cta-strip d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3" data-reveal> <div> <h3 class="h4 fw-bold text-white mb-1">Butuh Penawaran Harga Segera untuk Acara Anda?</h3> <p class="small text-light-muted mb-0">Kirimkan jumlah kebutuhan dan tanggal acara — tim sales kami membalas dalam hitungan menit.</p> </div> <a href="/minta-penawaran" class="btn sk-btn-gold px-4 flex-shrink-0">Minta Penawaran Sekarang</a> </div> </div> </section>  <section id="portfolio" class="sk-section-navy-alt py-5"> <div class="container-xl py-3"> <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4" data-reveal> <div> <span class="sk-section-tag">REKAM JEJAK PRODUKSI</span> <h2 class="sk-section-title mb-1">Galeri Kegiatan &amp; Portofolio</h2> <p class="text-light-muted mb-0">Filter berdasarkan jenis produk yang pernah kami produksi untuk berbagai instansi.</p> </div> <a href="/portofolio" class="btn sk-btn-outline">Lihat Semua Portofolio &rarr;</a> </div> <div class="sk-filter-pills mb-4" role="tablist" aria-label="Filter portofolio"> ${portfolioTabs.map((tab, idx) => renderTemplate`<button type="button"${addAttribute(`sk-filter-pill ${idx === 0 ? "active" : ""}`, "class")}${addAttribute(idx === 0 ? "all" : tab, "data-portfolio-filter")}> ${tab} </button>`)} </div> <div class="row g-4 mb-5"> ${portfolioItems.map((item) => renderTemplate`<div class="col-md-6 col-lg-4" data-portfolio-card${addAttribute(item.category, "data-portfolio-cat")} data-reveal> <article class="sk-portfolio-card"> <img${addAttribute(item.image || "/assets/img/kit-eksklusif.svg", "src")}${addAttribute(item.title, "alt")} class="sk-portfolio-img"> <div class="p-3 p-md-4 d-flex flex-column flex-grow-1"> <div class="d-flex justify-content-between align-items-center mb-2 gap-2"> <span class="sk-cat-pill">${item.category}</span> <span class="small fw-bold" style="color: var(--accent-bright);">★ ${item.rating}</span> </div> <h3 class="h6 fw-bold text-white mb-2">${item.title}</h3> <p class="small text-light-muted mb-3 flex-grow-1">${item.summary}</p> <div class="d-flex flex-wrap gap-1 mb-3"> ${item.tag_1 && renderTemplate`<span class="sk-spec-tag">${item.tag_1}</span>`} ${item.tag_2 && renderTemplate`<span class="sk-spec-tag">${item.tag_2}</span>`} ${item.tag_3 && renderTemplate`<span class="sk-spec-tag">${item.tag_3}</span>`} </div> <div class="d-flex justify-content-between align-items-center pt-2 border-top border-secondary-subtle"> <span class="small text-light-muted">${item.client_name}</span> <div class="d-flex gap-2 align-items-center"> <button type="button" class="sk-bookmark-btn"${addAttribute(item.slug, "data-bookmark-slug")}${addAttribute(item.title, "data-bookmark-title")}${addAttribute(`Simpan ${item.title}`, "aria-label")}> <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1z"></path> </svg> </button> <a${addAttribute(`/minta-penawaran?paket=${encodeURIComponent(item.title)}`, "href")} class="btn btn-sm sk-btn-gold">Pesan Serupa</a> </div> </div> </div> </article> </div>`)} </div> <div class="sk-cta-strip d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3" data-reveal> <div> <h3 class="h5 fw-bold text-white mb-1">Tertarik Memesan Seminar Kit untuk Kegiatan Anda?</h3> <p class="small text-light-muted mb-0">Dapatkan estimasi harga paket lengkap beserta mockup 3D gratis untuk presentasi panitia.</p> </div> <a href="/minta-penawaran" class="btn sk-btn-gold px-4 flex-shrink-0">Ajukan RFQ / Penawaran</a> </div> </div> </section>  <section id="why-us" class="sk-section-navy py-5"> <div class="container-xl py-3"> <div class="mb-4" data-reveal> <span class="sk-section-tag">KEUNGGULAN VENDOR</span> <h2 class="sk-section-title">Mengapa 170+ Perusahaan Mempercayakan Pengadaannya pada Kami?</h2> </div> <div class="row align-items-center g-4 mb-4"> <div class="col-lg-7" data-reveal> <h3 class="h5 fw-bold text-white mb-3">Keunggulan Kami Dibanding Vendor Lain</h3> <div class="d-flex flex-column gap-3"> <div class="sk-why-card"> <h4 class="h6 fw-bold text-white mb-1">Harga Tangan Pertama &amp; Fleksibel</h4> <p class="small text-light-muted mb-0">Produksi langsung di workshop sendiri memungkinkan penyesuaian spesifikasi agar masuk dalam pagu anggaran instansi.</p> </div> <div class="sk-why-card"> <h4 class="h6 fw-bold text-white mb-1">Kapasitas Produksi Besar &amp; QC Ketat</h4> <p class="small text-light-muted mb-0">Mampu menangani pesanan mulai dari 30 set hingga ribuan paket dengan pengecekan kualitas per unit.</p> </div> <div class="sk-why-card"> <h4 class="h6 fw-bold text-white mb-1">Fasilitas Sampel Pra-Produksi (Dummy)</h4> <p class="small text-light-muted mb-0">Tersedia pembuatan sampel fisik sebelum produksi massal untuk memastikan warna, ukuran, dan material tepat.</p> </div> <div class="sk-why-card"> <h4 class="h6 fw-bold text-white mb-1">Pengiriman Seluruh Indonesia</h4> <p class="small text-light-muted mb-0">Bekerja sama dengan kargo darat, laut, dan udara terpercaya lengkap dengan asuransi hingga lokasi acara.</p> </div> </div> </div> <div class="col-lg-5" data-reveal> <div class="sk-hero-showcase"> <img src="/assets/img/about-production.svg" alt="Alur Quality Control SeminarKu"> </div> </div> </div> <div class="row g-4" data-reveal> <div class="col-md-4"> <div class="sk-metric-card"> <strong class="fs-2 fw-bold" style="color: var(--accent-bright);">95%</strong> <div class="fw-bold text-white">Kepuasan Klien</div> <p class="small text-light-muted mb-0 mt-1">QC Ketat &amp; 100% Garansi Retur untuk cacat produksi.</p> </div> </div> <div class="col-md-4"> <div class="sk-metric-card"> <strong class="fs-2 fw-bold" style="color: var(--accent-bright);">96%</strong> <div class="fw-bold text-white">Tepat Jadwal</div> <p class="small text-light-muted mb-0 mt-1">Layanan Express siap kejar deadline acara mendadak.</p> </div> </div> <div class="col-md-4"> <div class="sk-metric-card"> <strong class="fs-2 fw-bold" style="color: var(--accent-bright);">170+</strong> <div class="fw-bold text-white">Mitra Instansi</div> <p class="small text-light-muted mb-0 mt-1">Kustomisasi penuh logo, kemasan box, dan kartu ucapan.</p> </div> </div> </div> </div> </section>  <section id="testimonials" class="sk-section-navy-alt py-5"> <div class="container-xl py-3"> <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4" data-reveal> <div> <span class="sk-section-tag">ULASAN PENGADAAN</span> <h2 class="sk-section-title mb-1">Testimoni Mitra &amp; Klien</h2> <p class="text-light-muted mb-0">Pengalaman tim procurement, humas, dan panitia acara yang memesan di SeminarKu.</p> </div> <div class="d-flex gap-2"> <button type="button" class="btn btn-sm sk-btn-outline" id="prevTestiBtn" aria-label="Testimoni sebelumnya">&larr; Sebelumnya</button> <button type="button" class="btn btn-sm sk-btn-gold" id="nextTestiBtn" aria-label="Testimoni berikutnya">Berikutnya &rarr;</button> </div> </div> <div class="mx-auto" style="max-width: 820px;" data-reveal> ${testimonials.map((t, idx) => renderTemplate`<div${addAttribute(`sk-navy-card ${idx === 0 ? "" : "d-none"}`, "class")} data-testi-slide> <div class="mb-2" style="color: var(--accent-bright); font-size: 18px;">★★★★★</div> <p class="fs-5 text-white mb-4" style="line-height: 1.65;">"${t.quote}"</p> <div class="d-flex align-items-center justify-content-between"> <div> <strong class="d-block text-white">${t.name}</strong> <span class="small text-light-muted">${t.role}</span> </div> <span class="sk-cat-pill">Verified B2B Client</span> </div> </div>`)} </div> </div> </section>  <section id="contact" class="sk-section-navy py-5"> <div class="container-xl py-3"> <div class="text-center mb-5" data-reveal> <span class="sk-section-tag">KONSULTASI CEPAT</span> <h2 class="sk-section-title">Kontak &amp; Pemesanan</h2> <p class="text-light-muted mb-0">Hubungi tim B2B kami untuk konsultasi spesifikasi, harga grosir, maupun pembuatan sampel.</p> </div> <div class="row g-4 mb-4" data-reveal> <div class="col-md-4"> <div class="sk-navy-card h-100"> <h3 class="h6 fw-bold text-white mb-2">Chat WhatsApp Sales</h3> <p class="mb-1 fw-bold" style="color: var(--accent-bright);">+62 812-5222-5479</p> <p class="small text-light-muted mb-0">Respon cepat 5–15 menit pada jam kerja untuk estimasi biaya &amp; stok.</p> </div> </div> <div class="col-md-4"> <div class="sk-navy-card h-100"> <h3 class="h6 fw-bold text-white mb-2">Jam Operasional &amp; Email</h3> <p class="mb-1 fw-bold" style="color: var(--accent-bright);">Senin–Sabtu, 08.00–17.00 WIB</p> <p class="small text-light-muted mb-0">Kirim dokumen RAB / spesifikasi ke <strong>sales@seminarku.id</strong>.</p> </div> </div> <div class="col-md-4"> <div class="sk-navy-card h-100"> <h3 class="h6 fw-bold text-white mb-2">Workshop &amp; Kantor</h3> <p class="mb-1 fw-bold" style="color: var(--accent-bright);">Kota Malang &amp; Jakarta Selatan</p> <p class="small text-light-muted mb-0">Perum Bulan Terang Utama, Malang 65132 &amp; Tebet, Jakarta Selatan.</p> </div> </div> </div> <div class="row g-4 align-items-stretch" data-reveal> <div class="col-lg-5"> <div class="sk-contact-accent h-100 d-flex flex-column justify-content-between"> <div> <h3 class="h4 fw-bold text-white mb-3">Siap Mewujudkan Pengadaan Berkualitas?</h3> <p class="small mb-4" style="opacity: 0.92;">
Kami mendampingi mulai dari pemilihan kombinasi item sesuai pagu anggaran hingga barang tiba di lokasi acara Anda.
</p> </div> <div class="row g-2 text-center"> <div class="col-4"> <div class="p-2 rounded" style="background: rgba(0, 0, 0, 0.22);"> <strong class="d-block">5-15 mnt</strong> <span style="font-size: 11px;">Respon Sales</span> </div> </div> <div class="col-4"> <div class="p-2 rounded" style="background: rgba(0, 0, 0, 0.22);"> <strong class="d-block">99%</strong> <span style="font-size: 11px;">Klien Puas</span> </div> </div> <div class="col-4"> <div class="p-2 rounded" style="background: rgba(0, 0, 0, 0.22);"> <strong class="d-block">500+</strong> <span style="font-size: 11px;">Proyek Selesai</span> </div> </div> </div> </div> </div> <div class="col-lg-7"> <div class="sk-contact-navy h-100 d-flex flex-column justify-content-between"> <div> <span class="sk-cat-pill mb-3 d-inline-block">Fast Response Sales</span> <h3 class="h4 fw-bold text-white mb-3">Diskusikan Kebutuhan Acara Anda Sekarang</h3> <ul class="sk-check-list mb-4 small text-light-muted"> <li>Surat Penawaran Harga Resmi (SPH) ber-kop perusahaan dalam &lt; 2 jam.</li> <li>Kelengkapan administrasi PKP, Faktur Pajak PPN 11%, serta PPh 22/23.</li> <li>Gratis desain mockup 3D dan opsi pembuatan dummy fisik sebelum produksi massal.</li> </ul> </div> <div class="d-flex flex-wrap gap-3"> <a href="/minta-penawaran" class="btn sk-btn-gold px-4">Isi Form Penawaran</a> <a href="/portofolio" class="btn sk-btn-hero-outline px-4">Lihat Portofolio</a> </div> </div> </div> </div> </div> </section>  <section id="faq" class="sk-section-navy-alt py-5"> <div class="container-xl py-3"> <div class="text-center mb-5" data-reveal> <span class="sk-section-tag">PUSAT INFORMASI</span> <h2 class="sk-section-title">Pertanyaan Sering Diajukan (FAQ)</h2> </div> <div class="row g-4"> <div class="col-lg-4" data-reveal> <div class="sk-navy-card h-100 d-flex flex-column justify-content-between"> <div> <h3 class="h5 fw-bold text-white mb-2">Butuh Konsultasi Pengadaan Khusus?</h3> <p class="small text-light-muted mb-4">
Jika Anda memerlukan penyesuaian spesifikasi paket, estimasi ongkos kirim kargo, atau format dokumen tender/LPSE, silakan ajukan permintaan penawaran.
</p> </div> <a href="/minta-penawaran" class="btn sk-btn-gold w-100">Konsultasi &amp; Minta Penawaran</a> </div> </div> <div class="col-lg-8" data-reveal> <div class="sk-filter-pills mb-3"> <button type="button" class="sk-filter-pill active" data-faq-tab="profil">Informasi &amp; Profil</button> <button type="button" class="sk-filter-pill" data-faq-tab="produk">Produk &amp; Area Kota</button> <button type="button" class="sk-filter-pill" data-faq-tab="pajak">Pajak &amp; Garansi</button> </div> <div data-faq-pane="profil"> <div class="sk-faq-item open"> <button type="button" class="sk-faq-btn" aria-expanded="true"> <span>Apa itu SeminarKu dan layanan apa saja yang disediakan?</span> <span>+</span> </button> <div class="sk-faq-body">
SeminarKu adalah vendor manufaktur B2B yang menyediakan paket seminar kit custom, corporate gift VIP, merchandise promosi, souvenir instansi, employee welcome kit, hingga custom hampers dengan layanan desain mockup hingga pengiriman ke seluruh Indonesia.
</div> </div> <div class="sk-faq-item"> <button type="button" class="sk-faq-btn" aria-expanded="false"> <span>Siapa saja target mitra yang dilayani oleh SeminarKu?</span> <span>+</span> </button> <div class="sk-faq-body">
Kami melayani pengadaan untuk kementerian/lembaga pemerintah, pemerintah daerah, BUMN, perbankan, universitas/kampus, organisasi profesi, event organizer, hingga perusahaan swasta dan startup.
</div> </div> </div> <div data-faq-pane="produk" class="d-none"> <div class="sk-faq-item open"> <button type="button" class="sk-faq-btn" aria-expanded="true"> <span>Berapa minimal pemesanan (MOQ) dan lama waktu produksi?</span> <span>+</span> </button> <div class="sk-faq-body">
Minimal pemesanan mulai dari 25–50 paket tergantung item (corporate gift mulai 30 set, seminar kit mulai 50 paket). Estimasi produksi normal 7–14 hari kerja, serta tersedia layanan express untuk acara mendesak.
</div> </div> <div class="sk-faq-item"> <button type="button" class="sk-faq-btn" aria-expanded="false"> <span>Apakah melayani pengiriman ke luar Jawa dan antar pulau?</span> <span>+</span> </button> <div class="sk-faq-body">
Ya. Kami rutin mengirim pesanan ke Jakarta, Bandung, Surabaya, Yogyakarta, Semarang, Malang, Denpasar, Makassar, Balikpapan, Samarinda, Palembang, hingga seluruh wilayah Indonesia dengan packing aman.
</div> </div> </div> <div data-faq-pane="pajak" class="d-none"> <div class="sk-faq-item open"> <button type="button" class="sk-faq-btn" aria-expanded="true"> <span>Apakah tersedia Faktur Pajak PPN dan dukungan pembayaran SPK?</span> <span>+</span> </button> <div class="sk-faq-body">
Ya, kami mendukung pembayaran berbasis Surat Perintah Kerja (SPK) / PO instansi dan menerbitkan e-Faktur PPN 11% serta dokumen pendukung PPh 22/23 secara lengkap.
</div> </div> <div class="sk-faq-item"> <button type="button" class="sk-faq-btn" aria-expanded="false"> <span>Bagaimana kebijakan garansi apabila ada produk yang cacat saat diterima?</span> <span>+</span> </button> <div class="sk-faq-body">
Setiap pesanan dilindungi 100% garansi retur/penggantian unit baru apabila ditemukan cacat cetak, jahitan rusak, atau ketidaksesuaian spesifikasi dengan mockup yang telah disetujui.
</div> </div> </div> </div> </div> </div> </section> ` })}`;
}, "D:/furniture/src/pages/index.astro", void 0);

const $$file = "D:/furniture/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
