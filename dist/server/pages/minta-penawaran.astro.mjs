import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BaKeJJqI.mjs';
import 'piccolore';
import { c as generateRfqCode, s as setFlash, $ as $$MainLayout, a as productCategories } from '../chunks/MainLayout_zTAebKvN.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$MintaPenawaran = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$MintaPenawaran;
  const RFQ_RECEIPT_COOKIE = "seminarku_rfq_receipt";
  const prefillPaket = (Astro2.url.searchParams.get("paket") ?? "").trim();
  const submittedCode = (Astro2.url.searchParams.get("kode") ?? "").trim();
  let values = {
    pic_name: "",
    company_name: "",
    email: "",
    phone: "",
    product_category: prefillPaket || "Paket Seminar Kit Eksklusif",
    quantity: "100",
    event_date: "",
    notes: ""
  };
  let inlineFlash = null;
  if (Astro2.request.method === "POST") {
    const form = await Astro2.request.formData();
    values = {
      pic_name: String(form.get("pic_name") ?? "").trim(),
      company_name: String(form.get("company_name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim().toLowerCase(),
      phone: String(form.get("phone") ?? "").trim(),
      product_category: String(form.get("product_category") ?? "").trim() || "Paket Seminar Kit Eksklusif",
      quantity: String(form.get("quantity") ?? "100"),
      event_date: String(form.get("event_date") ?? "").trim(),
      notes: String(form.get("notes") ?? "").trim()
    };
    const errors = [];
    if (values.pic_name.length < 2) errors.push("Nama lengkap PIC wajib diisi.");
    if (values.company_name.length < 2) errors.push("Nama instansi atau perusahaan wajib diisi.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.push("Format alamat email tidak valid.");
    const digits = values.phone.replace(/[^0-9]/g, "");
    if (digits.length < 8 || digits.length > 16) errors.push("Nomor telepon / WhatsApp wajib valid (8-16 digit).");
    const qty = Number(values.quantity);
    if (!Number.isFinite(qty) || qty < 10) errors.push("Estimasi jumlah pesanan minimal 10 paket/unit.");
    if (errors.length > 0) {
      inlineFlash = { type: "danger", message: errors.join(" ") };
    } else {
      const code = generateRfqCode();
      const receipt = {
        rfq_code: code,
        pic_name: values.pic_name,
        company_name: values.company_name,
        email: values.email,
        phone: values.phone,
        product_category: values.product_category,
        quantity: Math.round(qty),
        event_date: values.event_date,
        notes: values.notes,
        status: "baru"
      };
      Astro2.cookies.set(RFQ_RECEIPT_COOKIE, JSON.stringify(receipt), {
        path: "/minta-penawaran",
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1800
      });
      setFlash(Astro2.cookies, "success", `Permintaan penawaran berhasil dikirim dengan kode ${code}.`);
      return Astro2.redirect(`/minta-penawaran?kode=${code}`);
    }
  }
  let submittedRfq = null;
  if (submittedCode) {
    const rawReceipt = Astro2.cookies.get(RFQ_RECEIPT_COOKIE)?.value;
    if (rawReceipt) {
      try {
        const parsed = JSON.parse(rawReceipt);
        if (parsed && String(parsed.rfq_code ?? "").toUpperCase() === submittedCode.toUpperCase()) {
          submittedRfq = parsed;
        }
      } catch {
      }
    }
  }
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Formulir Permintaan Penawaran Resmi (RFQ) \u2014 SeminarKu", "flash": inlineFlash }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="sk-page-header"> <div class="container-xl"> <span class="sk-section-tag">PERMINTAAN PENAWARAN B2B</span> <h1 class="h2 fw-bold text-white mb-2">Formulir Permintaan Penawaran Resmi (RFQ)</h1> <p class="text-light-muted mb-0">Lengkapi detail kebutuhan pengadaan Anda untuk mendapatkan Surat Penawaran Harga (SPH) &amp; Mockup 3D Gratis.</p> </div> </section> <section class="sk-section-navy py-5"> <div class="container-xl"> ${submittedRfq ? renderTemplate`<div class="sk-navy-card mx-auto" style="max-width: 780px;"> <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-4 border-bottom border-secondary-subtle"> <div> <span class="sk-cat-pill mb-2 d-inline-block">RFQ TERCATAT</span> <h2 class="h4 fw-bold text-white mb-0">Bukti Pengajuan Penawaran (RFQ)</h2> </div> <div class="text-md-end"> <div class="small text-light-muted">Nomor Referensi</div> <strong class="fs-4" style="color: var(--accent-bright);">${submittedRfq.rfq_code}</strong> </div> </div> <div class="row g-3 small mb-4"> <div class="col-md-6"><span class="text-light-muted d-block">Nama PIC</span><strong class="text-white">${submittedRfq.pic_name}</strong></div> <div class="col-md-6"><span class="text-light-muted d-block">Instansi / Perusahaan</span><strong class="text-white">${submittedRfq.company_name}</strong></div> <div class="col-md-6"><span class="text-light-muted d-block">Email &amp; Telepon</span><strong class="text-white">${submittedRfq.email} &bull; ${submittedRfq.phone}</strong></div> <div class="col-md-6"><span class="text-light-muted d-block">Produk / Paket</span><strong class="text-white">${submittedRfq.product_category} (${submittedRfq.quantity} pcs)</strong></div> ${submittedRfq.event_date && renderTemplate`<div class="col-md-6"><span class="text-light-muted d-block">Target Tanggal Acara</span><strong class="text-white">${submittedRfq.event_date}</strong></div>`} <div class="col-md-6"><span class="text-light-muted d-block">Status</span><span class="sk-cat-pill">${submittedRfq.status}</span></div> </div> <div class="d-flex flex-wrap gap-2 no-print"> <button type="button" class="btn sk-btn-gold"${addAttribute(submittedRfq.rfq_code, "data-copy-code")}>Salin Kode RFQ</button> <button type="button" class="btn sk-btn-outline" onclick="window.print()">Cetak Bukti RFQ</button> <a href="/produk" class="btn btn-sm btn-outline-light rounded-pill ms-auto">Lihat Katalog Produk</a> </div> </div>` : renderTemplate`<div class="row g-4"> <div class="col-lg-7"> <div class="sk-form-card"> <h2 class="h5 fw-bold mb-1">Isi Formulir Pengadaan</h2> <p class="small text-muted mb-4">Tim sales B2B kami merespon dalam &lt; 2 jam kerja dengan estimasi harga dan mockup desain.</p> <form action="/minta-penawaran" method="POST"> <div class="row g-3"> <div class="col-md-6"> <label class="form-label small fw-semibold">Nama Lengkap PIC <span class="text-danger">*</span></label> <input type="text" name="pic_name"${addAttribute(values.pic_name, "value")} class="form-control" placeholder="Contoh: Andi Wijaya" required> </div> <div class="col-md-6"> <label class="form-label small fw-semibold">Nama Instansi / Perusahaan <span class="text-danger">*</span></label> <input type="text" name="company_name"${addAttribute(values.company_name, "value")} class="form-control" placeholder="PT / Kementerian / Universitas" required> </div> <div class="col-md-6"> <label class="form-label small fw-semibold">Alamat Email <span class="text-danger">*</span></label> <input type="email" name="email"${addAttribute(values.email, "value")} class="form-control" placeholder="pic@instansi.go.id" required> </div> <div class="col-md-6"> <label class="form-label small fw-semibold">Nomor WhatsApp / Telepon <span class="text-danger">*</span></label> <input type="tel" name="phone"${addAttribute(values.phone, "value")} class="form-control" placeholder="081234567890" required> </div> <div class="col-md-8"> <label class="form-label small fw-semibold">Paket / Kategori Produk <span class="text-danger">*</span></label> <input type="text" name="product_category" list="rfqCatOptions"${addAttribute(values.product_category, "value")} class="form-control" required> <datalist id="rfqCatOptions"> ${productCategories.map((c) => renderTemplate`<option${addAttribute(c.name, "value")}></option>`)} </datalist> </div> <div class="col-md-4"> <label class="form-label small fw-semibold">Estimasi Jumlah (Qty) <span class="text-danger">*</span></label> <input type="number" name="quantity" min="10"${addAttribute(values.quantity, "value")} class="form-control" required> </div> <div class="col-md-6"> <label class="form-label small fw-semibold">Target Tanggal Acara / Kirim</label> <input type="date" name="event_date"${addAttribute(values.event_date, "value")} class="form-control"> </div> <div class="col-12"> <label class="form-label small fw-semibold">Catatan Spesifikasi / Anggaran</label> <textarea name="notes" rows="3" class="form-control" placeholder="Sebutkan item yang diinginkan, metode cetak logo, kota tujuan pengiriman, atau kebutuhan Faktur PPN...">${values.notes}</textarea> </div> <div class="col-12"> <button type="submit" class="btn sk-btn-gold px-4 py-2 w-100">Kirim Permintaan Penawaran (RFQ)</button> </div> </div> </form> </div> </div> <div class="col-lg-5"> <div class="sk-navy-card h-100"> <span class="sk-cat-pill mb-3 d-inline-block">KEUNGGULAN LAYANAN B2B</span> <h2 class="h5 fw-bold text-white mb-3">Mengapa Mengajukan Penawaran di SeminarKu?</h2> <ul class="sk-check-list small text-light-muted mb-4"> <li><strong>PKP &amp; PPN 11%:</strong> Dukungan administrasi pajak lengkap (Faktur Pajak, PPh 22/23, SPK).</li> <li><strong>Respon &lt; 2 Jam:</strong> Surat Penawaran Harga (SPH) resmi dikirim cepat ke email/WhatsApp Anda.</li> <li><strong>Free Mockup 3D:</strong> Visualisasi penempatan logo instansi gratis sebelum produksi massal.</li> <li><strong>Garansi QC 100%:</strong> Penggantian unit apabila ditemukan cacat cetak atau kerusakan jahitan.</li> </ul> <div class="p-3 rounded" style="background: rgba(6, 37, 64, 0.7); border: 1px solid rgba(45, 212, 191, 0.25);"> <div class="small text-light-muted mb-1">Butuh bantuan langsung tim sales?</div> <strong class="text-white d-block">+62 812-5222-5479 (WhatsApp B2B)</strong> <span class="small text-light-muted">sales@seminarku.id</span> </div> </div> </div> </div>`} </div> </section> ` })}`;
}, "D:/furniture/src/pages/minta-penawaran.astro", void 0);

const $$file = "D:/furniture/src/pages/minta-penawaran.astro";
const $$url = "/minta-penawaran";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$MintaPenawaran,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
