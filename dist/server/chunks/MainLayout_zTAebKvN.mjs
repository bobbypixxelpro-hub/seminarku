import { e as createComponent, m as maybeRenderHead, g as addAttribute, r as renderTemplate, h as createAstro, l as renderSlot, k as renderComponent, n as renderHead } from './astro/server_BaKeJJqI.mjs';
import 'piccolore';
import 'clsx';
import crypto from 'node:crypto';

const productCategories = [
  {
    id: 1,
    name: "Seminar Kit",
    slug: "seminar-kit",
    description: "Paket lengkap tas, notebook, pulpen, dan lanyard custom untuk seminar, simposium, & diklat."
  },
  {
    id: 2,
    name: "Souvenir",
    slug: "souvenir",
    description: "Souvenir kantor, acara instansi, wisuda, dan event perusahaan dengan branding logo custom."
  },
  {
    id: 3,
    name: "Hampers",
    slug: "hampers",
    description: "Hampers eksklusif dan custom gift box untuk momen korporat, hari raya, dan apresiasi mitra."
  },
  {
    id: 4,
    name: "Corporate Gift",
    slug: "corporate-gift",
    description: "Bingkisan VIP eksekutif dengan hardbox mewah, tumbler grafir, powerbank, dan agenda kulit."
  },
  {
    id: 5,
    name: "Merchandise",
    slug: "merchandise",
    description: "Merchandise promosi untuk pameran, gathering, campus fair, dan aktivasi brand."
  },
  {
    id: 6,
    name: "Tumbler Custom",
    slug: "tumbler-custom",
    description: "Tumbler stainless SUS304 tahan panas/dingin dengan cetak laser grafir atau UV print full color."
  },
  {
    id: 7,
    name: "Lanyard Custom",
    slug: "lanyard-custom",
    description: "Lanyard tisu & polyester printing 2 sisi lengkap dengan card holder ID peserta."
  },
  {
    id: 8,
    name: "Pulpen Promosi",
    slug: "pulpen-promosi",
    description: "Pulpen metal grafir, pulpen gel, dan pulpen ramah lingkungan untuk event skala besar."
  },
  {
    id: 9,
    name: "Agenda Custom",
    slug: "agenda-custom",
    description: "Buku agenda hardcover, kulit sintetis emboss logo, dan spiral notebook custom."
  },
  {
    id: 10,
    name: "Kalender Custom",
    slug: "kalender-custom",
    description: "Kalender meja & dinding custom perusahaan dengan kertas art carton premium."
  }
];
const products = [
  {
    id: 1,
    category_id: 1,
    name: "Paket Seminar Kit Eksklusif (Tas + Agenda + Pulpen + Tumbler)",
    slug: "paket-seminar-kit-eksklusif",
    summary: "Paket best-seller untuk simposium, diklat BUMN, dan konferensi nasional dengan kemasan rapi siap bagi.",
    description: "Paket Seminar Kit Eksklusif memadukan tote bag kanvas/goodie bag spunbond premium, buku agenda A5 hardcover emboss logo, pulpen metal grafir, serta tumbler stainless SUS304. Cocok untuk pengadaan instansi pemerintah, kampus, maupun perusahaan swasta dengan dukungan SPK & Faktur Pajak PPN.",
    moq: 50,
    price_start: 145e3,
    material: "Kanvas Tebal + Kulit Sintetis + Stainless SUS304",
    print_method: "Sablon DTF, Emboss Logo & Laser Grafir",
    lead_time: "10-14 Hari Kerja",
    image: "/assets/img/kit-eksklusif.svg",
    is_popular: 1,
    status: "active"
  },
  {
    id: 2,
    category_id: 1,
    name: "Paket Seminar Kit Ekonomis Diklat & Campus",
    slug: "paket-seminar-kit-ekonomis",
    summary: "Solusi hemat untuk pelatihan mahasiswa, bimtek massal, dan workshop dengan kualitas terjaga.",
    description: "Berisi goodie bag spunbond press/tote bag blacu, blocknote isi 50 lembar cover full color, pulpen promosi sablon, dan lanyard tisu + ID holder. Siap diproduksi dalam kapasitas ribuan paket tepat waktu.",
    moq: 100,
    price_start: 45e3,
    material: "Blacu / Spunbond 75gsm + Art Carton 260gsm",
    print_method: "Offset Full Color & Sublimasi",
    lead_time: "7-10 Hari Kerja",
    image: "/assets/img/kit-ekonomis.svg",
    is_popular: 1,
    status: "active"
  },
  {
    id: 3,
    category_id: 4,
    name: "Executive VIP Corporate Gift Set Hardbox",
    slug: "executive-vip-corporate-gift-set",
    summary: "Set hadiah premium dengan hardbox magnet custom foam untuk direksi, pembicara, dan tamu VIP.",
    description: "Terdiri dari tumbler LED temperature SUS304, agenda kulit PU dengan pengunci magnet, pulpen metal eksklusif, dan flashdisk/powerbank custom dalam satu kotak hardbox berlapis busa eva presisi.",
    moq: 30,
    price_start: 285e3,
    material: "Hardbox Linen + Stainless 304 + PU Leather",
    print_method: "Laser Grafir + Hot Foil Stamping",
    lead_time: "10-14 Hari Kerja",
    image: "/assets/img/kit-vip.svg",
    is_popular: 1,
    status: "active"
  },
  {
    id: 4,
    category_id: 6,
    name: "Tumbler Stainless SUS304 Vacuum Flask Custom",
    slug: "tumbler-stainless-sus304-custom",
    summary: "Botol minum insulated tahan panas & dingin hingga 12 jam dengan grafir logo permanen.",
    description: "Tumbler kapasitas 500ml berbahan stainless steel food-grade SUS304 anti karat. Tersedia pilihan warna hitam matte, navy, putih, dan emerald dengan hasil cetak laser grafir atau UV Print 360 derajat.",
    moq: 50,
    price_start: 68e3,
    material: "Stainless Steel SUS304 Food Grade",
    print_method: "Laser Grafir / UV Print Full Wrap",
    lead_time: "5-8 Hari Kerja",
    image: "/assets/img/kit-tumbler.svg",
    is_popular: 1,
    status: "active"
  },
  {
    id: 5,
    category_id: 7,
    name: "Lanyard Tisu Printing 2 Sisi + Card Holder",
    slug: "lanyard-tisu-printing-custom",
    summary: "Tali ID card halus tidak mudah kusut dengan hasil cetak full color tajam dan stopper pengaman.",
    description: "Lanyard lebar 2 cm berbahan tisu lembut dilengkapi kait besi nikel/oval dan stopper. Dapat dipesan sepaket dengan ID card PVC maupun card holder kulit sintetis.",
    moq: 100,
    price_start: 14500,
    material: "Polyester Tisu Grade A + Kait Nikel",
    print_method: "Sublimasi Digital Full Color 2 Sisi",
    lead_time: "4-7 Hari Kerja",
    image: "/assets/img/kit-lanyard.svg",
    is_popular: 0,
    status: "active"
  },
  {
    id: 6,
    category_id: 9,
    name: "Buku Agenda Kulit Custom & Spiral Notebook A5",
    slug: "buku-agenda-kulit-custom",
    summary: "Notebook eksklusif A5 untuk rapat, seminar, dan employee welcome kit perusahaan.",
    description: "Isi 100 lembar kertas bookpaper cream 80gsm nyaman di mata, dengan sisipan halaman profil perusahaan full color. Cover dapat memilih kulit PU emboss atau hardcover laminasi doff.",
    moq: 50,
    price_start: 38e3,
    material: "PU Leather / Hardcover + Bookpaper 80gsm",
    print_method: "Blind Emboss, Foil Emas/Perak & UV Print",
    lead_time: "7-12 Hari Kerja",
    image: "/assets/img/kit-agenda.svg",
    is_popular: 0,
    status: "active"
  },
  {
    id: 7,
    category_id: 3,
    name: "Custom Hampers & Corporate Gift Box Lebaran / Tahun Baru",
    slug: "custom-hampers-corporate-gift-box",
    summary: "Hampers tematik dengan kartu ucapan custom, pita satin, dan pilihan isian premium.",
    description: "Dirancang khusus untuk kebutuhan bingkisan perusahaan kepada klien dan karyawan. Isi dapat disesuaikan: reed diffuser, mug keramik custom, teh/kopi artisan, tumbler, dan pouch kanvas.",
    moq: 30,
    price_start: 195e3,
    material: "Rigid Box Custom + Keramik / Kanvas",
    print_method: "UV Print & Pita Sablon Brand",
    lead_time: "10-14 Hari Kerja",
    image: "/assets/img/kit-hampers.svg",
    is_popular: 0,
    status: "active"
  },
  {
    id: 8,
    category_id: 5,
    name: "Tote Bag Kanvas Marsoto & Pouch Diklat Custom",
    slug: "tote-bag-kanvas-pouch-custom",
    summary: "Tas seminar berdaya tahan tinggi dengan jahitan rapi, resleting kuat, dan sablon tajam.",
    description: "Menggunakan bahan kanvas marsoto atau baby canvas premium yang mampu menahan beban laptop dan modul seminar. Tersedia ukuran potrait maupun landscape dengan furing dalam.",
    moq: 50,
    price_start: 39e3,
    material: "Kanvas Marsoto / Drill + Resleting YKK",
    print_method: "Sablon Plastisol / DTF / Bordir Komputer",
    lead_time: "7-10 Hari Kerja",
    image: "/assets/img/kit-totebag.svg",
    is_popular: 0,
    status: "active"
  },
  {
    id: 9,
    category_id: 2,
    name: "Employee Welcome Kit & Onboarding Box",
    slug: "employee-welcome-kit-onboarding",
    summary: "Paket penyambutan karyawan baru untuk memperkuat employer branding sejak hari pertama.",
    description: "Kombinasi kaos polo/t-shirt katun combed 24s, lanyard ID karyawan, tumbler grafir nama, notebook, dan stiker pack perusahaan dalam custom corrugated box berprinting.",
    moq: 25,
    price_start: 215e3,
    material: "Cotton Combed 24s + Box E-Flute Printing",
    print_method: "DTF, Laser Grafir & Offset Box",
    lead_time: "10-14 Hari Kerja",
    image: "/assets/img/kit-welcome.svg",
    is_popular: 1,
    status: "active"
  },
  {
    id: 10,
    category_id: 8,
    name: "Pulpen Promosi Metal Grafir & Kalender Meja 2026",
    slug: "pulpen-promosi-metal-kalender",
    summary: "Paket alat tulis branding untuk pameran, meja kerja klien, dan distribusi massal.",
    description: "Pulpen metal elegan dengan mekanisme putar dan tinta hitam lancar, dipadukan kalender meja hardboard 7 lembar full color dua sisi.",
    moq: 100,
    price_start: 19500,
    material: "Metal Aluminium + Art Carton 260gsm",
    print_method: "Laser Grafir + Offset Full Color",
    lead_time: "5-9 Hari Kerja",
    image: "/assets/img/kit-pulpen.svg",
    is_popular: 0,
    status: "active"
  }
];
const portfolioItems = [
  {
    id: 1,
    category: "Seminar Kit",
    title: "Seminar Kit Simposium Nasional",
    slug: "seminar-kit-simposium-nasional",
    summary: "Pengadaan tas seminar laptop, agenda emboss, dan pulpen grafir untuk peserta simposium skala nasional.",
    rating: "5.0",
    tag_1: "Simposium",
    tag_2: "3 Hari",
    tag_3: "500 Paket",
    client_name: "Kementerian & Asosiasi Profesi",
    image: "/assets/img/kit-eksklusif.svg"
  },
  {
    id: 2,
    category: "Tas & Konveksi",
    title: "Tote Bag Kanvas & Pouch Diklat",
    slug: "tote-bag-kanvas-pouch-diklat",
    summary: "Produksi tote bag kanvas marsoto dan pouch organizer jahitan presisi untuk diklat pemerintah daerah.",
    rating: "4.9",
    tag_1: "Diklat Pemda",
    tag_2: "Jahit Presisi",
    tag_3: "1.000 Pcs",
    client_name: "BPSDM Provinsi",
    image: "/assets/img/kit-totebag.svg"
  },
  {
    id: 3,
    category: "Wisuda & Plakat",
    title: "Souvenir & Plakat Wisuda Kampus",
    slug: "souvenir-plakat-wisuda-kampus",
    summary: "Plakat akrilik cetak UV presisi beserta map ijazah dan souvenir wisudawan universitas negeri.",
    rating: "5.0",
    tag_1: "Wisuda",
    tag_2: "Akrilik UV",
    tag_3: "2.500 Paket",
    client_name: "Universitas Negeri",
    image: "/assets/img/kit-ekonomis.svg"
  },
  {
    id: 4,
    category: "Seminar Kit",
    title: "Paket Seminar Kit Diklat & Bimtek",
    slug: "paket-seminar-kit-diklat-bimtek",
    summary: "Paket pengadaan resmi BUMN lengkap dengan berita acara serah terima, SPK, dan Faktur Pajak PPN.",
    rating: "4.9",
    tag_1: "Bimtek BUMN",
    tag_2: "Faktur PPN",
    tag_3: "350 Paket",
    client_name: "Korporasi BUMN",
    image: "/assets/img/kit-eksklusif.svg"
  },
  {
    id: 5,
    category: "Corporate Gift",
    title: "Executive VIP Corporate Gift Set",
    slug: "executive-vip-corporate-gift",
    summary: "Set bingkisan direksi dalam hardbox magnet mewah berisi tumbler LED, agenda PU leather, dan pulpen metal.",
    rating: "5.0",
    tag_1: "VIP Korporat",
    tag_2: "Hardbox Mewah",
    tag_3: "200 Set",
    client_name: "Perbankan Nasional",
    image: "/assets/img/kit-vip.svg"
  },
  {
    id: 6,
    category: "Merchandise",
    title: "Merchandise Edukasi Sekolah & Kids Kit",
    slug: "merchandise-edukasi-sekolah",
    summary: "Botol minum BPA-free, tas serut custom, dan alat tulis edukatif untuk program literasi sekolah.",
    rating: "4.9",
    tag_1: "Edukasi",
    tag_2: "BPA-Free",
    tag_3: "500 Paket",
    client_name: "Yayasan Pendidikan",
    image: "/assets/img/kit-ekonomis.svg"
  },
  {
    id: 7,
    category: "Merchandise",
    title: "Merchandise Dies Natalis & Milad Lembaga",
    slug: "merchandise-dies-natalis",
    summary: "Kaos polo bordir komputer, topi event, dan pin custom perayaan hari jadi lembaga pendidikan.",
    rating: "4.9",
    tag_1: "HUT Lembaga",
    tag_2: "Bordir Komputer",
    tag_3: "1.500 Pcs",
    client_name: "Institut Teknologi",
    image: "/assets/img/kit-welcome.svg"
  },
  {
    id: 8,
    category: "Merchandise",
    title: "Merchandise Outbound & Gathering Karyawan",
    slug: "merchandise-outbound-gathering",
    summary: "Jersey dryfit anti-UV, topi rimba, dan string bag tahan air untuk acara company gathering.",
    rating: "5.0",
    tag_1: "Gathering",
    tag_2: "Dryfit Anti-UV",
    tag_3: "300 Peserta",
    client_name: "Perusahaan Energi",
    image: "/assets/img/kit-welcome.svg"
  },
  {
    id: 9,
    category: "Corporate Gift",
    title: "Cinderamata Kunjungan Dinas Instansi",
    slug: "cinderamata-kunjungan-dinas",
    summary: "Plakat kombinasi kayu jati dan kuningan dalam kotak beludru eksklusif untuk tamu kehormatan.",
    rating: "4.8",
    tag_1: "Instansi Pemda",
    tag_2: "Kayu Jati",
    tag_3: "150 Set",
    client_name: "Pemerintah Kota",
    image: "/assets/img/kit-vip.svg"
  },
  {
    id: 10,
    category: "Corporate Gift",
    title: "Tech Corporate Gift Set Eksklusif",
    slug: "tech-corporate-gift-set",
    summary: "Powerbank 10.000mAh fast charging + USB flashdisk kulit custom dengan garansi tukar unit 1 tahun.",
    rating: "4.9",
    tag_1: "Tech Event",
    tag_2: "Garansi 1 Tahun",
    tag_3: "400 Pcs",
    client_name: "Perusahaan Teknologi",
    image: "/assets/img/kit-vip.svg"
  },
  {
    id: 11,
    category: "Hampers",
    title: "Buku Agenda & Kalender Meja Custom",
    slug: "buku-agenda-kalender-meja",
    summary: "Agenda kerja hardcover bookpaper dan kalender meja perusahaan untuk distribusi akhir tahun.",
    rating: "4.9",
    tag_1: "Percetakan",
    tag_2: "Bookpaper",
    tag_3: "1.000 Pcs",
    client_name: "Grup Manufaktur",
    image: "/assets/img/kit-agenda.svg"
  },
  {
    id: 12,
    category: "Tumbler Custom",
    title: "Tumbler Stainless SUS304 Laser Grafir",
    slug: "tumbler-stainless-laser-grafir",
    summary: "Tumbler vacuum insulated tahan 12 jam dengan grafir logo presisi anti pudar untuk event ESG.",
    rating: "5.0",
    tag_1: "Tumbler SUS304",
    tag_2: "Laser Grafir",
    tag_3: "500 Pcs",
    client_name: "Asuransi & Finansial",
    image: "/assets/img/kit-tumbler.svg"
  }
];
const blogPosts = [
  {
    id: 1,
    title: "7 Tips Memilih Paket Seminar Kit yang Berkesan dan Tidak Terbuang",
    slug: "tips-memilih-paket-seminar-kit-berkesan",
    category: "Panduan Pengadaan",
    excerpt: "Memilih isi seminar kit tidak cukup hanya murah—pertimbangkan fungsi harian peserta agar logo instansi Anda terus diingat.",
    content: "Pemilihan seminar kit yang tepat berperan besar dalam membangun kesan profesional sebuah acara. Utamakan produk fungsional seperti tumbler stainless SUS304, tote bag kanvas kuat, dan notebook bookpaper agar tetap digunakan peserta setelah acara berakhir.\n\nPastikan pula vendor menyediakan mockup 3D pra-produksi serta sampel fisik (dummy) untuk memverifikasi ketajaman warna sablon maupun presisi grafir sebelum produksi massal dimulai.",
    read_time: "4 mnt baca",
    image: "/assets/img/kit-eksklusif.svg"
  },
  {
    id: 2,
    title: "Panduan Dokumen Pengadaan B2B: SPK, PKP, PPN 11%, dan Faktur Pajak",
    slug: "panduan-dokumen-pengadaan-b2b-spk-ppn",
    category: "Pengadaan Instansi",
    excerpt: "Hal-hal administratif yang wajib disiapkan tim procurement perusahaan, BUMN, dan dinas saat memesan merchandise custom.",
    content: "Untuk pengadaan instansi pemerintah dan BUMN, kelengkapan legalitas vendor sama pentingnya dengan kualitas barang. Vendor terpercaya harus mampu menerbitkan penawaran harga resmi ber-kop perusahaan, menerima Surat Perintah Kerja (SPK), mendukung termin pembayaran sesuai kesepakatan, serta menerbitkan Faktur Pajak PPN 11% dan bukti potong PPh 22/23 secara tertib.",
    read_time: "5 mnt baca",
    image: "/assets/img/kit-vip.svg"
  },
  {
    id: 3,
    title: "Perbedaan Laser Grafir vs UV Print pada Tumbler Stainless SUS304",
    slug: "perbedaan-laser-grafir-uv-print-tumbler",
    category: "Edukasi Produk",
    excerpt: "Kapan sebaiknya memilih laser grafir yang elegan atau UV print full color untuk branding tumbler perusahaan Anda?",
    content: "Laser grafir mengikis lapisan powder coating tumbler sehingga menampilkan warna asli logam stainless di bawahnya—hasilnya permanen, elegan, dan tahan cuci seumur hidup. Sementara UV print mampu mencetak logo gradasi penuh warna (CMYK + white ink) secara presisi pada permukaan melengkung.\n\nPilih laser grafir untuk corporate gift eksekutif, dan UV print untuk event brand aktivasi yang membutuhkan warna logo cerah.",
    read_time: "3 mnt baca",
    image: "/assets/img/kit-tumbler.svg"
  },
  {
    id: 4,
    title: "Ide Employee Welcome Kit Modern untuk Meningkatkan Retensi Karyawan Baru",
    slug: "ide-employee-welcome-kit-modern",
    category: "Corporate Culture",
    excerpt: "Kombinasi merchandise harian yang membuat karyawan baru langsung merasa menjadi bagian dari tim sejak hari pertama.",
    content: "Onboarding box yang dirancang rapi menciptakan pengalaman pertama yang hangat. Kombinasikan kaos polo/t-shirt katun combed 24s, lanyard tisu full printing dengan ID holder, tumbler meja kerja, serta buku panduan budaya perusahaan yang dikemas dalam corrugated box berlogo.",
    read_time: "4 mnt baca",
    image: "/assets/img/kit-welcome.svg"
  },
  {
    id: 5,
    title: "Memilih Bahan Tas Seminar: Kanvas Marsoto, Drill, atau Spunbond?",
    slug: "memilih-bahan-tas-seminar-kanvas-drill-spunbond",
    category: "Edukasi Produk",
    excerpt: "Kenali karakteristik ketebalan kain, kapasitas beban, dan estimasi anggaran untuk masing-masing jenis tas seminar.",
    content: "Untuk acara diklat atau simposium yang menyertakan modul cetak tebal maupun laptop, bahan kanvas marsoto atau dinir D300/D1680 sangat disarankan karena jahitan bartack-nya kuat. Sedangkan untuk seminar mahasiswa berkapasitas ribuan peserta dengan anggaran ketat, tas blacu atau spunbond 75–100gsm menjadi opsi yang paling efisien.",
    read_time: "4 mnt baca",
    image: "/assets/img/kit-totebag.svg"
  },
  {
    id: 6,
    title: "Strategi Menyiapkan Hampers & Corporate Gift Box Akhir Tahun Tanpa Terlambat",
    slug: "strategi-hampers-corporate-gift-akhir-tahun",
    category: "Corporate Gift",
    excerpt: "Timeline pemesanan ideal H-30 sebelum acara agar proses mockup, produksi massal, dan QC berjalan mulus.",
    content: "Periode kuartal keempat dan menjelang hari raya biasanya mengalami lonjakan antrean produksi percetakan dan konveksi. Mengamankan jadwal produksi minimal 3–4 minggu sebelum tanggal pengiriman memberi ruang cukup untuk persetujuan dummy fisik dan inspeksi kualitas sebelum distribusi ke berbagai kota.",
    read_time: "3 mnt baca",
    image: "/assets/img/kit-hampers.svg"
  }
];
const categoryMap = new Map(productCategories.map((c) => [c.id, c]));
function getProductsWithCategory() {
  return products.filter((p) => p.status === "active").map((p) => {
    const cat = categoryMap.get(p.category_id);
    return {
      ...p,
      category_name: cat?.name ?? "Lainnya",
      category_slug: cat?.slug ?? ""
    };
  }).sort((a, b) => Number(b.is_popular) - Number(a.is_popular) || a.id - b.id);
}

const $$Astro$1 = createAstro();
const $$Navbar = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Navbar;
  const pathname = Astro2.url.pathname;
  const isActive = (path, exact = false) => exact ? pathname === path : pathname === path || pathname.startsWith(`${path}/`);
  return renderTemplate`${maybeRenderHead()}<header id="header" class="header d-flex align-items-center fixed-top no-print"> <div class="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between"> <a href="/" class="logo d-flex align-items-center me-auto me-xl-0" aria-label="SeminarKu Beranda"> <svg class="logo-emblem" width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"> <circle cx="20" cy="20" r="18" stroke="#2dd4bf" stroke-width="2.5" fill="#0b2540"></circle> <path d="M13 15.5C13 13.8431 14.3431 12.5 16 12.5H24C25.6569 12.5 27 13.8431 27 15.5V21.5C27 23.1569 25.6569 24.5 24 24.5H18.5L14 28V24.2C13.38 23.65 13 22.85 13 21.5V15.5Z" fill="#2dd4bf"></path> <text x="20" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="800" fill="#060606">SK</text> </svg> <span class="logo-wordmark"> <span class="brand-main">SEMINAR</span><span class="brand-accent">KU</span> </span> </a> <nav id="navmenu" class="navmenu" aria-label="Navigasi Utama"> <ul> <li><a href="/"${addAttribute(isActive("/", true) ? "active" : "", "class")}>Beranda</a></li> <li><a href="/tentang-kami"${addAttribute(isActive("/tentang-kami") ? "active" : "", "class")}>Tentang Kami</a></li> <li><a href="/layanan"${addAttribute(isActive("/layanan") ? "active" : "", "class")}>Layanan</a></li> <li><a href="/katalog"${addAttribute(isActive("/katalog") ? "active" : "", "class")}>Katalog</a></li> <li><a href="/portofolio"${addAttribute(isActive("/portofolio") ? "active" : "", "class")}>Portofolio</a></li> <li class="dropdown"> <a href="/produk"${addAttribute(isActive("/produk") ? "active" : "", "class")}> <span>Produk</span> <svg class="toggle-dropdown" width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"></path> </svg> </a> <ul> <li><a href="/produk">Semua Produk Custom</a></li> ${productCategories.map((cat) => renderTemplate`<li><a${addAttribute(`/produk?kategori=${cat.slug}`, "href")}>${cat.name}</a></li>`)} </ul> </li> <li><a href="/blog"${addAttribute(isActive("/blog") ? "active" : "", "class")}>Blog</a></li> <li><a href="/galeri"${addAttribute(isActive("/galeri") ? "active" : "", "class")}>Galeri</a></li> </ul> <button type="button" class="mobile-nav-toggle d-xl-none" aria-label="Toggle navigasi" aria-expanded="false"> <svg class="icon-menu" width="26" height="26" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"></path> </svg> <svg class="icon-close d-none" width="24" height="24" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"></path> </svg> </button> </nav> <a class="btn-getstarted" href="/minta-penawaran"> <span>Penawaran</span> <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"></path> </svg> </a> </div> </header>`;
}, "D:/furniture/src/components/Navbar.astro", void 0);

const FLASH_COOKIE = "seminarku_flash";
function formatRupiah(amount) {
  const val = Number(amount);
  if (!Number.isFinite(val) || val <= 0) return "Hubungi Sales";
  return "Rp " + Math.round(val).toLocaleString("id-ID");
}
function generateRfqCode() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let rand = "";
  for (let i = 0; i < 6; i++) {
    rand += chars[crypto.randomInt(0, chars.length)];
  }
  return `RFQ-${year}-${rand}`;
}
function setFlash(cookies, type, message) {
  cookies.set(FLASH_COOKIE, JSON.stringify({ type, message }), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60
  });
}
function popFlash(cookies) {
  const raw = cookies.get(FLASH_COOKIE)?.value;
  if (!raw) return null;
  cookies.delete(FLASH_COOKIE, { path: "/" });
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.message === "string") {
      return parsed;
    }
  } catch {
  }
  return null;
}

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$MainLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$MainLayout;
  const { title = "SeminarKu \u2014 Vendor Seminar Kit, Merchandise & Corporate Gift Custom", flash: inlineFlash = null } = Astro2.props;
  const flash = inlineFlash ?? popFlash(Astro2.cookies);
  const categories = productCategories.slice(0, 6);
  const cities = [
    "Jakarta",
    "Surabaya",
    "Bandung",
    "Yogyakarta",
    "Semarang",
    "Malang",
    "Denpasar",
    "Makassar",
    "Balikpapan",
    "Samarinda",
    "Palembang"
  ];
  return renderTemplate(_a || (_a = __template(['<html lang="id"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>', '</title><link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"><link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet"><link href="/assets/css/style.css?v=20261208f" rel="stylesheet">', '</head> <body class="seminarku-body"> ', ' <main class="main-wrapper"> ', " ", ' </main> <footer id="footer" class="sk-footer no-print"> <div class="container-xl"> <div class="row g-4 py-5"> <div class="col-lg-4"> <div class="d-flex align-items-center gap-2 mb-3"> <span class="logo-wordmark fs-4"> <span class="brand-main">SEMINAR</span><span class="brand-accent">KU</span> </span> </div> <p class="footer-desc mb-3">\nMitra pengadaan B2B seminar kit, merchandise promosi, souvenir instansi, dan corporate gift custom berkualitas dengan pengiriman ke seluruh Indonesia.\n</p> <ul class="footer-contact mb-3"> <li><strong>Workshop Malang:</strong> Perum Bulan Terang Utama, Kota Malang 65132</li> <li><strong>Kantor Jakarta:</strong> Tebet, Jakarta Selatan</li> <li><strong>Telepon / WA:</strong> +62 812-5222-5479</li> <li><strong>Email:</strong> sales@seminarku.id</li> </ul> <div class="social-links d-flex gap-2"> <a href="#footer" aria-label="Facebook">FB</a> <a href="#footer" aria-label="Instagram">IG</a> <a href="#footer" aria-label="Threads">TH</a> <a href="#footer" aria-label="TikTok">TT</a> </div> </div> <div class="col-sm-6 col-lg-2"> <h6 class="footer-heading">Tautan Penting</h6> <ul class="footer-links"> <li><a href="/">Beranda</a></li> <li><a href="/tentang-kami">Tentang Kami</a></li> <li><a href="/layanan">Layanan</a></li> <li><a href="/katalog">Katalog 2026</a></li> <li><a href="/portofolio">Portofolio</a></li> </ul> </div> <div class="col-sm-6 col-lg-2"> <h6 class="footer-heading">Layanan Kami</h6> <ul class="footer-links"> <li><a href="/minta-penawaran">Minta Penawaran</a></li> <li><a href="/produk?kategori=seminar-kit">Paket Seminar Kit</a></li> <li><a href="/produk?kategori=corporate-gift">Corporate Gift VIP</a></li> <li><a href="/produk?kategori=hampers">Custom Hampers</a></li> <li><a href="/blog">Blog &amp; Panduan</a></li> <li><a href="/galeri">Galeri Produksi</a></li> </ul> </div> <div class="col-sm-6 col-lg-2"> <h6 class="footer-heading">Kategori Produk</h6> <ul class="footer-links"> ', ' </ul> </div> <div class="col-sm-6 col-lg-2"> <h6 class="footer-heading">Area Multi-Kota</h6> <div class="d-flex flex-wrap gap-1"> ', ' </div> </div> </div> <div class="footer-bottom"> <p class="mb-0">&copy; ', ' <strong>SeminarKu</strong>. Vendor Seminar Kit &amp; Corporate Gift Custom Indonesia.</p> </div> </div> </footer> <div id="skToast" class="sk-toast no-print" role="status" aria-live="polite"></div> <a href="/minta-penawaran" class="sk-wa-fab no-print" aria-label="Minta Penawaran Cepat" title="Minta Penawaran Cepat"> <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path d="M16 8c0 3.866-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.584.296-1.925.864-4.181 1.234-.2.032-.352-.176-.273-.362.354-.836.674-1.95.77-2.966C.744 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7M5 8a1 1 0 1 0-2 0 1 1 0 0 0 2 0m4 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2"></path> </svg> </a> <button type="button" id="skScrollTop" class="sk-scroll-top no-print" aria-label="Kembali ke atas" title="Kembali ke atas"> <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5"></path> </svg> </button> <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script> <script src="/assets/js/app.js?v=20261208c"><\/script> </body> </html>'])), title, renderHead(), renderComponent($$result, "Navbar", $$Navbar, {}), flash && renderTemplate`<div class="container-xl pt-3 no-print" style="margin-top: 86px;"> <div${addAttribute(`sk-alert sk-alert-${flash.type}`, "class")} role="alert"> <span>${flash.message}</span> <button type="button" class="sk-alert-close" aria-label="Tutup">&times;</button> </div> </div>`, renderSlot($$result, $$slots["default"]), categories.map((cat) => renderTemplate`<li><a${addAttribute(`/produk?kategori=${cat.slug}`, "href")}>${cat.name}</a></li>`), cities.map((city) => renderTemplate`<span class="sk-city-chip">${city}</span>`), (/* @__PURE__ */ new Date()).getFullYear());
}, "D:/furniture/src/layouts/MainLayout.astro", void 0);

export { $$MainLayout as $, productCategories as a, blogPosts as b, generateRfqCode as c, formatRupiah as f, getProductsWithCategory as g, portfolioItems as p, setFlash as s };
