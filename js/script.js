/* ==========================================================
   DATA — edit bagian ini untuk mengganti isi portofolio
   ========================================================== */

// Teks yang berganti-ganti di hero
const roles = [
  'Pengembang Web',
  'Pemula Frontend',
  'Pembelajar Teknologi'
];

// Daftar kemampuan (level 0-100)
const skills = [
  { name: 'HTML',         icon: 'bi-filetype-html', level: 90 },
  { name: 'CSS',          icon: 'bi-filetype-css',  level: 80 },
  { name: 'JavaScript',   icon: 'bi-filetype-js',   level: 70 },
  { name: 'Bootstrap',    icon: 'bi-bootstrap',     level: 80 },
  { name: 'Git & GitHub', icon: 'bi-github',        level: 65 },
  { name: 'Desain UI',    icon: 'bi-palette',       level: 60 },
];

// Daftar proyek / tugas kuliah (minimal 5).
// Halaman demo ada di folder projects/, gambar di folder img/.
// Kosongkan demo / repo / report ('') jika tidak ada; tombolnya otomatis disembunyikan.
// Demo berisi alamat lokal (projects/...) akan tampil sebagai pratinjau langsung di jendela detail.
const projects = [
  {
    title: 'Website Portofolio',
    category: 'Web',
    course: 'Pemrograman Web 1',
    desc: 'Website pribadi responsif dengan tema biru soft, dibuat dengan HTML, CSS, JavaScript, dan Bootstrap.',
    image: 'img/proyek-1.jpg',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    demo: '',
    repo: '',
    report: ''
  },
  {
    title: 'Aplikasi To-Do List',
    category: 'JavaScript',
    course: 'Pemrograman Web 1',
    desc: 'Catat, selesaikan, filter, dan hapus tugas harian. Data tersimpan di browser.',
    image: 'img/proyek-2.jpg',
    tags: ['JavaScript', 'DOM', 'localStorage'],
    demo: 'projects/todo/index.html',
    repo: '',
    report: ''
  },
  {
    title: 'Landing Page Kafe',
    category: 'Web',
    course: 'Pemrograman Web 1',
    desc: 'Halaman promosi kafe dengan menu, galeri, dan formulir reservasi meja.',
    image: 'img/proyek-3.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'projects/kafe/index.html',
    repo: '',
    report: ''
  },
  {
    title: 'Kalkulator Sederhana',
    category: 'JavaScript',
    course: 'Pemrograman Web 1',
    desc: 'Kalkulator dengan operasi dasar dan riwayat lima hitungan terakhir.',
    image: 'img/proyek-4.jpg',
    tags: ['JavaScript', 'Event'],
    demo: 'projects/kalkulator/index.html',
    repo: '',
    report: ''
  },
  {
    title: 'Desain Aplikasi Mobile',
    category: 'Desain',
    course: 'Desain UI/UX',
    desc: 'Rancangan antarmuka aplikasi belajar untuk ponsel dengan tiga layar yang bisa diklik.',
    image: 'img/proyek-5.jpg',
    tags: ['UI/UX', 'HTML', 'CSS'],
    demo: 'projects/mobile-ui/index.html',
    repo: '',
    report: ''
  },
  {
    title: 'Website Toko Online',
    category: 'Web',
    course: 'Pemrograman Web 1',
    desc: 'Katalog produk dengan keranjang belanja, jumlah barang, dan total harga.',
    image: 'img/proyek-6.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'projects/toko/index.html',
    repo: '',
    report: ''
  },
];
