/*
  ================================================================
  FILE YANG DIEDIT SETIAP KALI MENU ATAU DATA GIZI BERUBAH
  ================================================================

  Ganti teks atau angka yang berada di antara tanda kutip.
  Pertahankan tanda kutip, koma, kurung, dan nama bagian agar halaman tetap bekerja.
*/

window.LABEL_DATA = {
  page: {
    title: "Menu Hari Ini | SPPG Parang Tambung Kota Makassar",
    description: "Informasi menu dan kandungan gizi SPPG Parang Tambung Kota Makassar.",
    programName: "Program Makan Bergizi Gratis",
    eyebrow: "Informasi sajian",
    heading: "Menu Bergizi Hari Ini",
    intro:
      "Lihat menu, kandungan gizi tiap kelompok porsi, dan informasi konsumsi dalam satu halaman.",
  },

  serving: {
    // Format machineDate harus TAHUN-BULAN-TANGGAL.
    machineDate: "2026-11-20",
    date: "Jumat, 20 November 2026",
  },

  // Urutan 5 sekat standar Ompreng SUS304 (bebas ganti nama menu setiap hari):
  // Baris 1: Makanan Pokok / Karbohidrat (Cekungan Bulat Kiri Bawah)
  // Baris 2: Lauk Protein Hewani (Cekungan Oval Lebar Kanan Bawah)
  // Baris 3: Lauk Protein Nabati (Cekungan Kapsul Kanan Atas)
  // Baris 4: Sayuran & Serat (Cekungan Kapsul Kiri Atas)
  // Baris 5: Buah / Pencuci Mulut (Cekungan Persegi Tengah Atas)
  menu: [
    { value: "Nasi Putih" },
    { value: "Udang Crispy" },
    { value: "Tahu Goreng Tumis Kecap" },
    { value: "Tumis Labu Siam Kacang Panjang" },
    { value: "Buah Semangka" },
  ],

  // Ganti nilai setiap kelompok sesuai perhitungan petugas/ahli gizi.
  nutrition: {
    groups: [
      {
        name: "Porsi Kecil",
        items: [
          { label: "Energi", value: "480,44", unit: "kkal", highlight: true },
          { label: "Protein", value: "20,85", unit: "g" },
          { label: "Karbohidrat", value: "65,49", unit: "g" },
          { label: "Lemak", value: "15,84", unit: "g" },
          { label: "Serat", value: "2,28", unit: "g" },
        ],
      },
      {
        name: "Porsi Besar",
        items: [
          { label: "Energi", value: "539,77", unit: "kkal", highlight: true },
          { label: "Protein", value: "24,10", unit: "g" },
          { label: "Karbohidrat", value: "76,52", unit: "g" },
          { label: "Lemak", value: "16,12", unit: "g" },
          { label: "Serat", value: "2,38", unit: "g" },
        ],
      },
      {
        name: "Porsi Balita",
        items: [
          { label: "Energi", value: "426,72", unit: "kkal", highlight: true },
          { label: "Protein", value: "17,70", unit: "g" },
          { label: "Karbohidrat", value: "55,85", unit: "g" },
          { label: "Lemak", value: "15,61", unit: "g" },
          { label: "Serat", value: "2,25", unit: "g" },
        ],
      },
      {
        name: "Porsi Bumil Busui",
        items: [
          { label: "Energi", value: "647,82", unit: "kkal", highlight: true },
          { label: "Protein", value: "28,43", unit: "g" },
          { label: "Karbohidrat", value: "96,65", unit: "g" },
          { label: "Lemak", value: "17,50", unit: "g" },
          { label: "Serat", value: "2,49", unit: "g" },
        ],
      },
    ],
  },

  safety: {
    consumption: "Batas aman konsumsi 2 jam setelah makanan diterima.",
    allergy:
      "Jika ada penerima manfaat yang memiliki riwayat alergi tertentu, silakan sampaikan segera.",
  },

  sppg: {
    name: "SPPG Parang Tambung Kota Makassar",
    unit: "Satuan Pelayanan Pemenuhan Gizi",
    address: "Parang Tambung, Kota Makassar, Sulawesi Selatan",
    instagramLabel: "@sppg.parangtambung",
    instagramUrl: "https://www.instagram.com/sppgparangtambung",
    lastUpdated: "20 November 2026",
  },
};
