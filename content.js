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
    machineDate: "2026-11-16",
    date: "Senin, 16 November 2026",
  },

  // Urutan 5 sekat standar Ompreng SUS304 (bebas ganti nama menu setiap hari):
  // Baris 1: Makanan Pokok / Karbohidrat (Cekungan Bulat Kiri Bawah)
  // Baris 2: Lauk Protein Hewani (Cekungan Oval Lebar Kanan Bawah)
  // Baris 3: Lauk Protein Nabati (Cekungan Kapsul Kanan Atas)
  // Baris 4: Sayuran & Serat (Cekungan Kapsul Kiri Atas)
  // Baris 5: Buah / Pencuci Mulut (Cekungan Persegi Tengah Atas)
  menu: [
    { value: "Nasi Putih" },
    { value: "Chicken Bulgogi" },
    { value: "Oseng Oseng Tahu" },
    { value: "Tumis Wortel Kol" },
    { value: "Buah Melon" },
  ],

  // Ganti nilai setiap kelompok sesuai perhitungan petugas/ahli gizi.
  nutrition: {
    groups: [
      {
        name: "Porsi Kecil",
        items: [
          { label: "Energi", value: "489,53", unit: "kkal", highlight: true },
          { label: "Protein", value: "21,43", unit: "g" },
          { label: "Karbohidrat", value: "59,28", unit: "g" },
          { label: "Lemak", value: "19,05", unit: "g" },
          { label: "Serat", value: "1,62", unit: "g" },
        ],
      },
      {
        name: "Porsi Besar",
        items: [
          { label: "Energi", value: "561,05", unit: "kkal", highlight: true },
          { label: "Protein", value: "25,55", unit: "g" },
          { label: "Karbohidrat", value: "70,48", unit: "g" },
          { label: "Lemak", value: "20,12", unit: "g" },
          { label: "Serat", value: "1,85", unit: "g" },
        ],
      },
      {
        name: "Porsi Balita",
        items: [
          { label: "Energi", value: "444,90", unit: "kkal", highlight: true },
          { label: "Protein", value: "20,38", unit: "g" },
          { label: "Karbohidrat", value: "49,65", unit: "g" },
          { label: "Lemak", value: "18,84", unit: "g" },
          { label: "Serat", value: "1,60", unit: "g" },
        ],
      },
      {
        name: "Porsi Bumil Busui",
        items: [
          { label: "Energi", value: "689,50", unit: "kkal", highlight: true },
          { label: "Protein", value: "32,85", unit: "g" },
          { label: "Karbohidrat", value: "90,70", unit: "g" },
          { label: "Lemak", value: "22,29", unit: "g" },
          { label: "Serat", value: "2,02", unit: "g" },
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
    lastUpdated: "16 November 2026",
  },
};
