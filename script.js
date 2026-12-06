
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
    demo: '', repo: '', report: ''
  },
  {
    title: 'Aplikasi To-Do List',
    category: 'JavaScript',
    course: 'Pemrograman Web 1',
    desc: 'Catat, selesaikan, filter, dan hapus tugas harian. Data tersimpan di browser.',
    image: 'img/proyek-2.jpg',
    tags: ['JavaScript', 'DOM', 'localStorage'],
    demo: 'projects/todo/index.html', repo: '', report: ''
  },
  {
    title: 'Landing Page Kafe',
    category: 'Web',
    course: 'Pemrograman Web 1',
    desc: 'Halaman promosi kafe dengan menu, galeri, dan formulir reservasi meja.',
    image: 'img/proyek-3.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'projects/kafe/index.html', repo: '', report: ''
  },
  {
    title: 'Kalkulator Sederhana',
    category: 'JavaScript',
    course: 'Pemrograman Web 1',
    desc: 'Kalkulator dengan operasi dasar dan riwayat lima hitungan terakhir.',
    image: 'img/proyek-4.jpg',
    tags: ['JavaScript', 'Event'],
    demo: 'projects/kalkulator/index.html', repo: '', report: ''
  },
  {
    title: 'Desain Aplikasi Mobile',
    category: 'Desain',
    course: 'Desain UI/UX',
    desc: 'Rancangan antarmuka aplikasi belajar untuk ponsel dengan tiga layar yang bisa diklik.',
    image: 'img/proyek-5.jpg',
    tags: ['UI/UX', 'HTML', 'CSS'],
    demo: 'projects/mobile-ui/index.html', repo: '', report: ''
  },
  {
    title: 'Website Toko Online',
    category: 'Web',
    course: 'Pemrograman Web 1',
    desc: 'Katalog produk dengan keranjang belanja, jumlah barang, dan total harga.',
    image: 'img/proyek-6.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'projects/toko/index.html', repo: '', report: ''
  },
];


/* ==========================================================
   FUNGSI
   ========================================================== */

// 1. Efek mengetik di hero
function initTyping() {
  const el = document.getElementById('typed-role');
  let roleIdx = 0,
      charIdx = 0,
      deleting = false;

  function tick() {
    const word = roles[roleIdx];

    el.textContent = word.slice(0, charIdx);

    if (!deleting && charIdx < word.length) {
      charIdx++;
    } else if (!deleting) {
      deleting = true;
      return setTimeout(tick, 1400);
    } else if (charIdx > 0) {
      charIdx--;
    } else {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }

    setTimeout(tick, deleting ? 50 : 100);
  }

  tick();
}


// 2. Tampilkan kemampuan
function renderSkills() {
  document.getElementById('skills-list').innerHTML = skills.map(s => `
    <div class="col-md-6 col-lg-4">
      <div class="skill-card">
        <div class="skill-head">
          <span>
            <i class="bi ${s.icon}"></i>${s.name}
          </span>
          <span>${s.level}%</span>
        </div>

        <div class="progress"
             role="progressbar"
             aria-label="${s.name}"
             aria-valuenow="${s.level}"
             aria-valuemin="0"
             aria-valuemax="100">

          <div class="progress-bar" data-level="${s.level}"></div>

        </div>
      </div>
    </div>
  `).join('');

  // Animasikan bar saat section terlihat
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.querySelectorAll('.progress-bar')
        .forEach(bar => bar.style.width = bar.dataset.level + '%');

      obs.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  observer.observe(document.getElementById('skills-list'));
}


// 3. Tampilkan proyek + filter kategori
function renderProjects(filter = 'Semua') {
  const list = filter === 'Semua'
    ? projects
    : projects.filter(p => p.category === filter);

  document.getElementById('project-list').innerHTML = list.map(p => `
    <div class="col-md-6 col-lg-4">
      <article class="project-card" role="button" tabindex="0" data-index="${projects.indexOf(p)}" aria-label="Lihat detail ${p.title}">

        <img src="${p.image}"
             alt="Tampilan proyek ${p.title}"
             loading="lazy"
             onerror="this.onerror=null;this.src='https://placehold.co/640x400/dbeafe/3b82f6?text=${encodeURIComponent(p.title)}'">

        <div class="project-body">
          <small class="fw-semibold text-primary mb-1">${p.course}</small>
          <h3>${p.title}</h3>

          <p>${p.desc}</p>

          <div>
            ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>

          <div class="project-links">
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Demo</a>` : ''}
            ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener"><i class="bi bi-github"></i> Kode</a>` : ''}
            ${p.report ? `<a href="${p.report}" target="_blank" rel="noopener"><i class="bi bi-file-earmark-text"></i> Laporan</a>` : ''}
          </div>
          <span class="card-hint">Lihat detail <i class="bi bi-arrow-right-short"></i></span>
        </div>

      </article>
    </div>
  `).join('');
}


function initFilter() {
  const bar = document.getElementById('filter-bar');
  const categories = ['Semua', ...new Set(projects.map(p => p.category))];

  bar.innerHTML = categories.map((c, i) =>
    `<button class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${c}">${c}</button>`
  ).join('');

  bar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');

    if (!btn) return;

    bar.querySelectorAll('.filter-btn')
      .forEach(b => b.classList.remove('active'));

    btn.classList.add('active');

    renderProjects(btn.dataset.filter);
  });
}


// 4. Klik kartu proyek -> tampilkan detail + tombol kunjungi laman
function initProjectModal() {
  const list = document.getElementById('project-list');
  const modalEl = document.getElementById('projectDetail');
  const modal = new bootstrap.Modal(modalEl);
  const frame = document.getElementById('pd-frame');
  const frameWrap = document.getElementById('pd-preview-wrap');
  modalEl.addEventListener('hidden.bs.modal', () => { frame.src = 'about:blank'; });   // hentikan pratinjau saat ditutup

  function openDetail(card) {
    const p = projects[card.dataset.index];
    if (!p) return;

    const img = document.getElementById('pd-img');
    const placeholder = 'https://placehold.co/640x400/dbeafe/3b82f6?text=' + encodeURIComponent(p.title);
    img.onerror = () => { img.onerror = null; img.src = placeholder; };
    img.src = p.image;
    img.alt = 'Tampilan proyek ' + p.title;

    // Demo lokal tampil sebagai pratinjau langsung; selain itu tampilkan gambar
    const isLocal = Boolean(p.demo) && !/^https?:\/\//i.test(p.demo);
    frameWrap.classList.toggle('d-none', !isLocal);
    img.classList.toggle('d-none', isLocal);
    frame.src = isLocal ? p.demo : 'about:blank';

    document.getElementById('pd-course').textContent = p.course;
    document.getElementById('pd-title').textContent = p.title;
    document.getElementById('pd-desc').textContent = p.desc;
    document.getElementById('pd-tags').innerHTML =
      p.tags.map(t => `<span class="tag">${t}</span>`).join('');

    const links = [];
    if (p.demo)   links.push(`<a class="btn btn-primary-soft" href="${p.demo}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> ${isLocal ? 'Buka layar penuh' : 'Kunjungi laman'}</a>`);
    if (p.repo)   links.push(`<a class="btn btn-outline-soft" href="${p.repo}" target="_blank" rel="noopener"><i class="bi bi-github"></i> Lihat kode</a>`);
    if (p.report) links.push(`<a class="btn btn-outline-soft" href="${p.report}" target="_blank" rel="noopener"><i class="bi bi-file-earmark-text"></i> Buka laporan</a>`);

    document.getElementById('pd-links').innerHTML = links.length
      ? links.join('')
      : '<p class="mb-0 small">Link proyek ini belum tersedia.</p>';

    modal.show();
  }

  list.addEventListener('click', e => {
    if (e.target.closest('a')) return;            // link Demo/Kode tetap langsung terbuka
    const card = e.target.closest('.project-card');
    if (card) openDetail(card);
  });

  list.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.project-card');
    if (!card || e.target.closest('a')) return;
    e.preventDefault();
    openDetail(card);
  });
}


// 5. Navbar berubah saat scroll + tombol ke atas
function initScroll() {
  const navbar = document.getElementById('navbar');
  const toTop = document.getElementById('to-top');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > 500);
  };

  window.addEventListener('scroll', onScroll);

  onScroll();

  toTop.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  // Tutup menu mobile setelah link diklik
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.getElementById('navMenu');

      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getInstance(menu).hide();
      }
    });
  });
}


// 6. Validasi form kontak
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', e => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      status.textContent = '';
      return;
    }

    // Demo: belum terhubung ke server. Bisa disambungkan ke Formspree / EmailJS.
    status.innerHTML = '<span class="text-success fw-semibold">Pesan terkirim. Terima kasih!</span>';

    form.reset();

    form.classList.remove('was-validated');
  });
}


/* ==========================================================
   JALANKAN SAAT HALAMAN SIAP
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('year').textContent = new Date().getFullYear();

  initTyping();
  renderSkills();
  initFilter();
  renderProjects();
  initProjectModal();
  initScroll();
  initContactForm();

});
