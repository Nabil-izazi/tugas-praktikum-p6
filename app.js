(function () {
  const skillGroups = [
    { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Vue.js'] },
    { title: 'Backend', items: ['PHP', 'Laravel', 'MySQL'] },
    { title: 'Design Tools & Workflow', items: ['Figma', 'Git'] },
  ];

  const projects = [
    {
      id: 'forcetech',
      number: '01',
      category: 'FULL-STACK WEB',
      title: 'ForceTech SQDigital',
      urlDisplay: 'github.com/Nabil-izazi/ForceTech_SQDigital',
      repoUrl: 'https://github.com/Nabil-izazi/ForceTech_SQDigital',
      shortDesc:
        'Aplikasi Sistem Informasi Manajemen SDM (HRIS) berbasis web untuk pengelolaan data karyawan, struktur divisi, dan alur administrasi tim.',
      modalDesc:
        'Aplikasi Sistem Informasi Manajemen SDM (HRIS) yang dikembangkan secara kolaboratif menggunakan arsitektur MVC Laravel 12 dan database relasional MySQL dengan fokus pada efisiensi administrasi data pegawai.',
      features: [
        'Pengelolaan data karyawan dan struktur divisi terpusat dengan relasi MySQL',
        'Arsitektur MVC Laravel 12 yang modular dan mudah dikembangkan bersama tim',
        'Antarmuka administrasi berbasis Tailwind CSS yang ringkas dan responsif',
      ],
      tags: ['Laravel 12', 'MySQL', 'Tailwind CSS'],
      wireframe: 'dashboard',
    },
    {
      id: 'farmasi',
      number: '02',
      category: 'PUBLIC HEALTH PORTAL',
      title: 'UPTD Instalasi Farmasi Banjarmasin',
      urlDisplay: 'github.com/Nabil-izazi/UPTD-Instalasi-Farmasi-Banjarmasin',
      repoUrl: 'https://github.com/Nabil-izazi/UPTD-Instalasi-Farmasi-Banjarmasin',
      shortDesc:
        'Antarmuka portal informasi instansi farmasi daerah untuk penyajian profil layanan, alur distribusi obat, dan keterbukaan informasi publik.',
      modalDesc:
        'Dirancang khusus untuk kebutuhan informasi instansi kesehatan daerah dengan fokus pada keterbacaan informasi publik, navigasi jelas, dan tampilan responsif di berbagai ukuran layar.',
      features: [
        'Struktur informasi publik yang jelas untuk profil layanan dan distribusi obat',
        'Navigasi intuitif yang memudahkan masyarakat menemukan informasi penting',
        'Tata letak responsif dengan HTML5, Tailwind CSS, dan interaksi JavaScript',
      ],
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript'],
      wireframe: 'portal',
    },
    {
      id: 'hackathon',
      number: '03',
      category: 'HACKATHON PROTOTYPE',
      title: 'Warung Makan Bejo Joss (Hackathon)',
      urlDisplay: 'github.com/Nabil-izazi/hackaton',
      repoUrl: 'https://github.com/Nabil-izazi/hackaton',
      shortDesc:
        'Prototipe web profil usaha kuliner lokal yang dibangun dalam kompetisi hackathon untuk membantu digitalisasi katalog menu dan informasi lokasi usaha.',
      modalDesc:
        'Dibangun dalam waktu terbatas bersama fadhil pada hackathon tekweb dengan fokus pada kecepatan akses, visualisasi menu kuliner yang menggugah, serta kemudahan navigasi pelanggan di perangkat mobile.',
      features: [
        'Katalog menu kuliner digital yang ringkas dan mudah dijelajahi pelanggan',
        'Informasi lokasi dan profil usaha lokal yang jelas serta cepat diakses',
        'Tata letak mobile-first menggunakan HTML5, Tailwind CSS, dan JavaScript',
      ],
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript'],
      wireframe: 'hackathon',
    },
  ];

  function renderWireframe(type) {
    if (type === 'dashboard') {
      return `
        <div class="p-3 grid grid-cols-12 gap-2 h-28">
          <div class="col-span-3 rounded bg-slate-800/90 p-1.5 space-y-1.5">
            <div class="h-1.5 w-8 rounded bg-amber-accent/80"></div>
            <div class="h-1.5 w-full rounded bg-slate-700"></div>
            <div class="h-1.5 w-5/6 rounded bg-slate-700"></div>
            <div class="h-1.5 w-4/6 rounded bg-slate-700"></div>
          </div>
          <div class="col-span-9 space-y-2">
            <div class="grid grid-cols-3 gap-1.5">
              <div class="h-7 rounded bg-slate-800 border border-slate-700/80 p-1"><div class="h-1.5 w-4 rounded bg-amber-accent"></div></div>
              <div class="h-7 rounded bg-slate-800 border border-slate-700/80 p-1"><div class="h-1.5 w-6 rounded bg-slate-500"></div></div>
              <div class="h-7 rounded bg-slate-800 border border-slate-700/80 p-1"><div class="h-1.5 w-5 rounded bg-slate-500"></div></div>
            </div>
            <div class="h-12 rounded bg-slate-800/80 border border-slate-700/70 p-2 flex items-end gap-1.5">
              <div class="w-3 h-4 rounded-t bg-slate-600"></div>
              <div class="w-3 h-7 rounded-t bg-slate-500"></div>
              <div class="w-3 h-5 rounded-t bg-slate-600"></div>
              <div class="w-3 h-8 rounded-t bg-amber-accent"></div>
              <div class="w-3 h-6 rounded-t bg-slate-500"></div>
            </div>
          </div>
        </div>`;
    }
    if (type === 'portal') {
      return `
        <div class="p-3 space-y-2 h-28">
          <div class="h-8 rounded bg-slate-800 border border-slate-700/80 px-2.5 flex items-center justify-between">
            <div class="h-1.5 w-16 rounded bg-slate-400"></div>
            <div class="h-3 w-10 rounded bg-amber-accent/90"></div>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div class="h-12 rounded bg-slate-800/90 border border-slate-700/70 p-1.5 space-y-1"><div class="h-5 rounded bg-slate-700"></div><div class="h-1.5 w-8 rounded bg-slate-500"></div></div>
            <div class="h-12 rounded bg-slate-800/90 border border-slate-700/70 p-1.5 space-y-1"><div class="h-5 rounded bg-slate-700"></div><div class="h-1.5 w-8 rounded bg-amber-accent/70"></div></div>
            <div class="h-12 rounded bg-slate-800/90 border border-slate-700/70 p-1.5 space-y-1"><div class="h-5 rounded bg-slate-700"></div><div class="h-1.5 w-8 rounded bg-slate-500"></div></div>
          </div>
        </div>`;
    }
    return `
      <div class="p-3 grid grid-cols-3 gap-2 h-28">
        <div class="rounded bg-slate-800/80 border border-slate-700/70 p-1.5 space-y-1.5"><div class="h-1.5 w-7 rounded bg-slate-400"></div><div class="h-5 rounded bg-slate-700/90"></div><div class="h-5 rounded bg-slate-700/90"></div></div>
        <div class="rounded bg-slate-800/80 border border-slate-700/70 p-1.5 space-y-1.5"><div class="h-1.5 w-9 rounded bg-amber-accent"></div><div class="h-6 rounded bg-slate-700/90 border-l-2 border-amber-accent"></div><div class="h-4 rounded bg-slate-700/90"></div></div>
        <div class="rounded bg-slate-800/80 border border-slate-700/70 p-1.5 space-y-1.5"><div class="h-1.5 w-6 rounded bg-emerald-400/80"></div><div class="h-5 rounded bg-slate-700/90"></div></div>
      </div>`;
  }

  // Render Keahlian
  const skillsContainer = document.getElementById('skills-container');
  skillsContainer.innerHTML = skillGroups
    .map(function (group, idx) {
      const borderClass = idx > 0 ? 'pt-4 border-t border-slate-100' : '';
      const badges = group.items
        .map(function (skill) {
          return `<span tabindex="0" class="skill-badge">${skill}</span>`;
        })
        .join('');
      return `
        <div class="${borderClass}">
          <h4 class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">${group.title}</h4>
          <div class="flex flex-wrap gap-2">${badges}</div>
        </div>`;
    })
    .join('');

  // Render Kartu Proyek
  const projectsGrid = document.getElementById('projects-grid');
  projectsGrid.innerHTML = projects
    .map(function (p) {
      const tagBadges = p.tags
        .map(function (t) {
          return `<span class="font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">${t}</span>`;
        })
        .join('');
      return `
        <article class="group bg-sand/50 rounded-xl border border-slate-200 overflow-hidden flex flex-col transition duration-200 hover:-translate-y-1 hover:border-obsidian focus-within:ring-2 focus-within:ring-amber-accent active:scale-[0.99]">
          <div class="bg-obsidian p-4 border-b border-slate-200">
            <div class="rounded-lg border border-slate-700 bg-charcoal overflow-hidden">
              <div class="flex items-center justify-between gap-2 px-3 py-2 border-b border-slate-700/80 bg-obsidian/70">
                <div class="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span class="w-2 h-2 rounded-full bg-slate-600"></span>
                  <span class="w-2 h-2 rounded-full bg-slate-600"></span>
                  <span class="w-2 h-2 rounded-full bg-amber-accent"></span>
                </div>
                <span class="font-mono text-[10px] text-slate-400 truncate ml-2">${p.urlDisplay}</span>
              </div>
              ${renderWireframe(p.wireframe)}
            </div>
          </div>
          <div class="p-6 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="font-mono text-xs font-semibold text-amber-600">${p.number}</span>
              <span class="font-mono text-[11px] uppercase tracking-wider text-slate-500">${p.category}</span>
            </div>
            <h3 class="font-display text-xl font-bold text-obsidian">${p.title}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed flex-1">${p.shortDesc}</p>
            <div class="mt-4 flex flex-wrap gap-1.5">${tagBadges}</div>
            <button type="button" data-project="${p.id}" class="open-project-btn btn-dark mt-5 w-full">Lihat Detail</button>
          </div>
        </article>`;
    })
    .join('');

  // Toggle Hamburger Menu Mobile
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconHamburger = document.getElementById('icon-hamburger');
  const iconClose = document.getElementById('icon-close');

  function setMobileMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    iconHamburger.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }

  menuToggle.addEventListener('click', function () {
    setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  // Interaksi Modal Detail Proyek
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalDescription = document.getElementById('modal-description');
  const modalFeatures = document.getElementById('modal-features');
  const modalTags = document.getElementById('modal-tags');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalCloseX = document.getElementById('modal-close-x');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  let lastFocusedButton = null;

  function openModal(projectId, triggerEl) {
    const data = projects.find(function (item) {
      return item.id === projectId;
    });
    if (!data) return;

    lastFocusedButton = triggerEl || null;
    modalCategory.textContent = `${data.number} / ${data.category}`;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.modalDesc;
    modalRepoLink.href = data.repoUrl;

    modalFeatures.innerHTML = data.features
      .map(function (item) {
        return `<li>${item}</li>`;
      })
      .join('');

    modalTags.innerHTML = data.tags
      .map(function (tag) {
        return `<span class="font-mono text-xs px-2.5 py-1 rounded border border-slate-200 bg-sand text-obsidian">${tag}</span>`;
      })
      .join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    if (lastFocusedButton) lastFocusedButton.focus();
  }

  projectsGrid.addEventListener('click', function (event) {
    const btn = event.target.closest('.open-project-btn');
    if (btn) openModal(btn.getAttribute('data-project'), btn);
  });

  modalCloseX.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (event) {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
})();
