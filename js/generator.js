document.addEventListener("DOMContentLoaded", () => {
  const fileInput = document.querySelector('input[type="file"]');
  const inputs = document.querySelectorAll("input");
  const selects = document.querySelectorAll("select");
  const textarea = document.querySelector("textarea");

  const nameInput = [...inputs].find(el =>
    /nama|produk|name/i.test(el.placeholder || el.name || el.id)
  );

  const priceInput = [...inputs].find(el =>
    /harga|price/i.test(el.placeholder || el.name || el.id)
  );

  const categorySelect = selects[0];
  const styleSelect = selects[1];

  const generateButton = [...document.querySelectorAll("button")].find(btn =>
    /generate/i.test(btn.textContent)
  );

  if (!generateButton) {
    console.log("Tombol Generate tidak ditemukan.");
    return;
  }

  generateButton.addEventListener("click", () => {
    const nama =
      nameInput?.value.trim() || "Produk Premium";

    const harga =
      priceInput?.value.trim() || "99000";

    const kategori =
      categorySelect?.value || "Fashion";

    const gaya =
      styleSelect?.value || "Menarik & Profesional";

    const detail =
      textarea?.value.trim() ||
      "Produk berkualitas, nyaman digunakan dan cocok untuk kebutuhan sehari-hari.";

    const hargaFormat = formatRupiah(harga);

    const hasil = buatKonten(
      nama,
      hargaFormat,
      kategori,
      gaya,
      detail
    );

    tampilkanHasil(hasil);
  });

  function formatRupiah(value) {
    const angka = String(value).replace(/[^\d]/g, "");

    if (!angka) return "Rp0";

    return "Rp" + Number(angka).toLocaleString("id-ID");
  }

  function buatKonten(nama, harga, kategori, gaya, detail) {
    return {
      judul:
        `${nama} ${kategori} Premium - Pilihan Tepat untuk Kamu`,

      deskripsi:
        `${nama} hadir dengan kualitas yang nyaman dan cocok untuk kebutuhan sehari-hari. ` +
        `${detail} Dapatkan sekarang dengan harga ${harga}.`,

      whatsapp:
        `🔥 PROMO ${nama}!\n\n` +
        `${detail}\n\n` +
        `💰 Harga: ${harga}\n` +
        `✨ Gaya: ${gaya}\n\n` +
        `Jangan sampai kehabisan. Yuk order sekarang! 🛒`,

      instagram:
        `✨ ${nama} ✨\n\n` +
        `${detail}\n\n` +
        `💰 ${harga}\n` +
        `🔥 Cocok untuk kamu yang mencari produk berkualitas.\n\n` +
        `Order sekarang sebelum kehabisan! 🛍️`,

      hashtag:
        `#${bersihkan(nama)} #${kategori.toLowerCase()} ` +
        `#jualanonline #olshop #promosi #produkkeren #fyp`,

      promosi:
        `🔥 PROMO SPESIAL!\n` +
        `${nama} sekarang hanya ${harga}.\n` +
        `Stok terbatas — jangan sampai kehabisan!`
    };
  }

  function bersihkan(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 30);
  }

  function tampilkanHasil(data) {
    let hasilBox = document.getElementById("hasil-generator");

    if (!hasilBox) {
      hasilBox = document.createElement("section");
      hasilBox.id = "hasil-generator";

      hasilBox.style.margin = "25px 0";
      hasilBox.style.padding = "20px";
      hasilBox.style.border = "1px solid rgba(0,255,120,.25)";
      hasilBox.style.borderRadius = "20px";
      hasilBox.style.background = "#06110a";

      generateButton.parentElement.appendChild(hasilBox);
    }

    hasilBox.innerHTML = `
      <h2>✨ Konten Berhasil Dibuat</h2>

      ${blok("🏷️ Judul Produk", data.judul)}

      ${blok("📝 Deskripsi", data.deskripsi)}

      ${blok("💬 Caption WhatsApp", data.whatsapp)}

      ${blok("📸 Caption Instagram", data.instagram)}

      ${blok("🔥 Hashtag", data.hashtag)}

      ${blok("🚀 Kalimat Promosi", data.promosi)}

      <button id="salin-semua"
        style="
          width:100%;
          padding:15px;
          border:0;
          border-radius:12px;
          background:#16d66b;
          color:#001b0a;
          font-weight:800;
          font-size:16px;
          margin-top:10px;
        ">
        📋 SALIN SEMUA KONTEN
      </button>
    `;

    document.getElementById("salin-semua").onclick = async () => {
      const semua =
`JUDUL
${data.judul}

DESKRIPSI
${data.deskripsi}

WHATSAPP
${data.whatsapp}

INSTAGRAM
${data.instagram}

HASHTAG
${data.hashtag}

PROMOSI
${data.promosi}`;

      try {
        await navigator.clipboard.writeText(semua);
        alert("✅ Semua konten berhasil disalin!");
      } catch (error) {
        alert("Konten siap disalin. Browser tidak mengizinkan clipboard otomatis.");
      }
    };

    hasilBox.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function blok(judul, isi) {
    return `
      <div style="
        margin-top:16px;
        padding:15px;
        border-radius:14px;
        background:#0b1710;
        border:1px solid rgba(255,255,255,.08);
      ">
        <h3 style="margin:0 0 8px;">${judul}</h3>
        <div style="
          white-space:pre-line;
          line-height:1.6;
          color:#d8e3dc;
        ">${escapeHTML(isi)}</div>
      </div>
    `;
  }

  function escapeHTML(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
});
// ================================
// JUALINAI - FOTO PRODUK
// ================================

const uploadBox = document.querySelector('input[type="file"]');

if (uploadBox) {
  uploadBox.addEventListener("change", function () {
    const file = this.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("❌ Pilih file foto/gambar.");
      return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
      let preview = document.getElementById("preview-produk");

      if (!preview) {
        preview = document.createElement("img");
        preview.id = "preview-produk";

        preview.style.width = "100%";
        preview.style.maxHeight = "320px";
        preview.style.objectFit = "contain";
        preview.style.borderRadius = "16px";
        preview.style.marginTop = "15px";
        preview.style.background = "#071009";
        preview.style.border = "1px solid rgba(0,255,120,.2)";

        uploadBox.parentElement.appendChild(preview);
      }

      preview.src = e.target.result;

      localStorage.setItem(
        "jualinai_foto_produk",
        e.target.result
      );
    };

    reader.readAsDataURL(file);
  });
}


// ================================
// SHARE WHATSAPP
// ================================

document.addEventListener("click", function (e) {

  if (e.target.id === "share-whatsapp") {

    const text = document.getElementById("konten-share")?.innerText || "";

    const url =
      "https://wa.me/?text=" +
      encodeURIComponent(text);

    window.open(url, "_blank");
  }

});


// ================================
// RIWAYAT PRODUK
// ================================

function simpanRiwayatProduk(data) {

  const riwayat =
    JSON.parse(localStorage.getItem("jualinai_riwayat") || "[]");

  riwayat.unshift({
    id: Date.now(),
    tanggal: new Date().toLocaleString("id-ID"),
    judul: data.judul,
    deskripsi: data.deskripsi,
    whatsapp: data.whatsapp,
    instagram: data.instagram,
    hashtag: data.hashtag,
    promosi: data.promosi
  });

  // Maksimal 20 riwayat
  localStorage.setItem(
    "jualinai_riwayat",
    JSON.stringify(riwayat.slice(0, 20))
  );
}