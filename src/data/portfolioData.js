const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/portofolio/';
const asset = (p) => `${base.replace(/\/$/, '')}/${p.replace(/^\.?\//, '')}`;

export const portfolioData = {
  profile: {
    name: "Rahmat Fadhil Syauqy",
    role: "Full-Stack & Quality Assurance Engineer",
    status: "Fresh Graduate · Aktif Mencari Pekerjaan",
    openToWork: true,
    rolesSought: [
      "Full-Stack Developer",
      "Quality Assurance (QA) Engineer / SDET",
      "Software Engineer",
      "Backend Engineer",
    ],
    workPreferences: "Tersedia untuk Full-Time, Kontrak, Remote, Hybrid, maupun On-site.",
    location: "Indonesia (WIB / UTC+7)",
    phone: "+62 812-7067-8170",
    phoneClean: "6281270678170",
    education: {
      degree: "S1 Teknik Informatika",
      institution: "Institut Teknologi Sumatera (ITERA)",
    },
    bio: [
      "Saya lulusan Teknik Informatika ITERA yang berfokus pada pengembangan aplikasi web Full-Stack dan penjaminan mutu perangkat lunak (Quality Assurance). Terbiasa membangun sistem dari perancangan arsitektur basis data relasional yang kokoh, logika backend yang terstruktur, hingga antarmuka pengguna yang responsif, tangguh, dan teruji secara menyeluruh.",
      "Memiliki pengalaman membangun platform marketplace sewa akomodasi modern (Next.js & PostgreSQL) dengan rekayasa anti-double booking, sistem presensi kedinasan berbasis Laravel 12 dengan 120 automated test suite (Pest/PHPUnit), sistem Point-of-Sale (POS), hingga integrasi AI dan Cloud Computing. Berkomitmen menghadirkan perangkat lunak yang andal, aman, dan berkinerja tinggi.",
    ],
    photo: asset("image/IMG_7949.png"),
    photoFallback: "https://placehold.co/600x800/f8fafc/2563eb?text=Fadhil",
    contact: {
      email: "rahmatfadhilsauqy08@gmail.com",
      github: "https://github.com/fadhilsyauqy",
      linkedin: "https://linkedin.com/in/fadhilsyauqy08",
      phone: "+62 812-7067-8170",
    },
  },

  skillsMatrix: [
    {
      category: "Bahasa Pemrograman",
      skills: ["TypeScript", "JavaScript", "PHP", "Python", "SQL", "HTML & CSS"],
    },
    {
      category: "Framework & Full-Stack",
      skills: ["Next.js (App Router)", "React.js", "Laravel", "Node.js & Express.js", "Tailwind CSS", "Bootstrap"],
    },
    {
      category: "Quality Assurance & Testing",
      skills: ["Pest PHP & PHPUnit", "Automated Testing (120+ Tests)", "API Testing (Postman)", "Concurrency & Race Condition QA", "Error Boundary & UI Resilience"],
    },
    {
      category: "Basis Data & DevOps",
      skills: ["PostgreSQL", "MySQL", "Prisma ORM", "Google Cloud (GCP)", "Vercel", "Git & GitHub"],
    },
  ],

  featuredProjects: [
    {
      id: "ruang-rehat",
      index: "01",
      title: "Ruang Rehat — Platform Marketplace Akomodasi & Vacation Rental",
      category: "Full-Stack Web & Quality Assurance",
      timeline: "Production Web Platform",
      summary:
        "Platform marketplace akomodasi dan vacation rental modern yang dibangun untuk ekosistem pariwisata Indonesia. Mengadopsi standar finansial Rupiah murni (zero-floating error), operasional WIB (UTC+7), perlindungan dana bersama (escrow & dispute resolution), serta kepatuhan perlindungan data pribadi (UU PDP).",
      highlights: [
        "Rekayasa Concurrency & Integritas: Penerapan Pessimistic Row-Level Locking (SELECT ... FOR UPDATE) saat checkout guna mencegah double-booking pada transaksi serentak.",
        "Frontend UI/UX Resilience: Arsitektur Zero-Blocking Dialogs, validasi berkas client-side RAM guard, proteksi double-submission, dan Hierarchical Error Boundaries dengan Incident ID yang aman.",
        "Arsitektur Full-Stack Modern: Next.js (App Router) + React 19, TypeScript strict mode, Prisma ORM, PostgreSQL, payment gateway Midtrans Snap terproteksi, dan notifikasi email transaksional Resend.",
      ],
      coverImage: asset("image/ruang-rehat/home.png"),
      technologies: ["Next.js (App Router)", "React 19", "TypeScript", "Prisma ORM", "PostgreSQL", "Midtrans", "Tailwind CSS v4"],
      github: "https://github.com/fadhilsyauqy/ruang-rehat-projects",
      liveUrl: "https://ruang-rehat-projects.vercel.app",
      slides: [
        {
          img: asset("image/ruang-rehat/home.png"),
          desc: "Katalog akomodasi dengan filter tanggal anti-benturan, pencarian multi-kriteria, dan navigasi responsif.",
        },
        {
          img: asset("image/ruang-rehat/detail.png"),
          desc: "Detail properti: visualisasi fasilitas, kalkulasi biaya sewa Rupiah murni, dan formulir booking terproteksi.",
        },
        {
          img: asset("image/ruang-rehat/search_map.png"),
          desc: "Peta interaktif Leaflet terintegrasi dengan daftar akomodasi real-time dan bounding-box filter.",
        },
        {
          img: asset("image/ruang-rehat/signin.png"),
          desc: "Autentikasi NextAuth aman dengan proteksi sesi, enkripsi password, dan pemisahan hak akses Guest/Host/Admin.",
        },
      ],
    },
    {
      id: "kpu-bukittinggi",
      index: "02",
      title: "Sistem Presensi & Kinerja Pegawai KPU Kota Bukittinggi (SLKP)",
      category: "Enterprise Full-Stack & Automated Testing",
      timeline: "Proyek Sistem Pemerintahan & Magang KPU",
      summary:
        "Aplikasi enterprise Sistem Laporan Kinerja Pegawai (SLKP) & Presensi Digital untuk Sekretariat Komisi Pemilihan Umum (KPU) Kota Bukittinggi. Mengotomatisasi absensi kedinasan berbasis jam dinas resmi, alur persetujuan cuti bertingkat (multi-tier approval), penerbitan naskah dinas PDF ber-QR Code kriptografis publik, serta audit trail forensik.",
      highlights: [
        "Komprehensif Quality Assurance: Didukung 120 automated test cases (723 assertions) menggunakan Pest & PHPUnit yang memverifikasi skenario otentikasi, validasi presensi, RBAC, dan proteksi brute-force.",
        "Asynchronous Queue & Fail-Safe: Integrasi Google Spreadsheet KPU menggunakan database queue worker dengan 3-tier exponential backoff retry dan monitoring manual.",
        "Audit Trail & Keamanan Siber: Pencatatan rekam jejak aksi mutasi (activity logs) dengan diff snapshot JSON, IP tracking, Role-Based Access Control (RBAC), serta portal verifikasi dokumen publik tanpa login.",
      ],
      coverImage: asset("image/kpu/dashboard.png"),
      technologies: ["Laravel 12", "PHP 8.2+", "PostgreSQL", "Pest / PHPUnit (120 Tests)", "Tailwind CSS", "DomPDF", "PWA"],
      github: "https://github.com/fadhilsyauqy/SLKP-KPUBukittinggi",
      liveUrl: null,
      slides: [
        {
          img: asset("image/kpu/dashboard.png"),
          desc: "Dashboard monitoring presensi dan analitik kinerja staf Komisi Pemilihan Umum (KPU) Kota Bukittinggi.",
        },
        {
          img: asset("image/kpu/form.png"),
          desc: "Formulir presensi instan (<100ms) dengan validasi jam dinas ketat dan alur cuti multi-tier approval.",
        },
        {
          img: asset("image/kpu/login.png"),
          desc: "Halaman autentikasi berjenjang dengan proteksi brute-force rate-limiting dan middleware kewajiban ganti sandi awal.",
        },
        {
          img: asset("image/kpu/home.png"),
          desc: "Halaman beranda portal presensi responsif berstandar PWA (Progressive Web App) dengan tema KPU.",
        },
      ],
    },
    {
      id: "pos-merapi",
      index: "03",
      title: "Sistem POS Toko Merapi",
      category: "Full-Stack Web & Database",
      timeline: "Proyek Sistem Informasi Retail",
      summary:
        "Aplikasi Point-of-Sale menyeluruh untuk operasional retail Toko Merapi. Mengotomatisasi kasir, pemrosesan transaksi real-time, pencatatan invoice digital, verifikasi pembayaran, serta analitik omzet berkala.",
      highlights: [
        "Arsitektur backend modular berbasis Node.js dan Express dengan pemisahan route dan controller yang rapi.",
        "Pemodelan basis data relasional PostgreSQL dengan integritas transaksi dan relasi tabel penjualan/inventaris.",
        "Dashboard visual interaktif untuk rekapitulasi data penjualan harian dan laporan omzet produk.",
      ],
      coverImage: asset("image/Pos Merapi/dashboard.png"),
      technologies: ["Node.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
      github: "https://github.com/fadhilsyauqy/POS-Toko-Merapi",
      liveUrl: null,
      slides: [
        {
          img: asset("image/Pos Merapi/dashboard.png"),
          desc: "Dashboard analitik penjualan: ringkasan pendapatan, grafik transaksi, dan ringkasan stok.",
        },
        {
          img: asset("image/Pos Merapi/transaksi.png"),
          desc: "Modul kasir: input barang belanjaan, kalkulasi subtotal otomatis, dan pembuatan struk transaksi.",
        },
        {
          img: asset("image/Pos Merapi/kon_byr.png"),
          desc: "Modul konfirmasi dan verifikasi status pembayaran transaksi.",
        },
        {
          img: asset("image/Pos Merapi/statistik.png"),
          desc: "Laporan statistik performa produk dan visualisasi tren omzet penjualan.",
        },
        {
          img: asset("image/Pos Merapi/login.png"),
          desc: "Antarmuka autentikasi pengguna POS dengan proteksi sesi.",
        },
      ],
    },
    {
      id: "tani-care",
      index: "04",
      title: "Tani Care",
      category: "Cloud Computing & AI",
      timeline: "Capstone Project",
      summary:
        "Sistem deteksi penyakit tanaman berbasis computer vision dan machine learning. Mengidentifikasi anomali serta gejala patogen pada daun tanaman melalui analisis citra visual, di-deploy pada infrastruktur Cloud.",
      highlights: [
        "Pipeline pengolahan citra daun dan inferensi model machine learning berbasis Python.",
        "Penyebaran arsitektur server inferensi pada Google Cloud Platform (GCP).",
        "Kolaborasi tim lintas disiplin untuk integrasi model cerdas ke platform siap pakai.",
      ],
      coverImage: asset("image/tani/mockup.png"),
      technologies: ["Python", "Google Cloud", "Computer Vision", "REST API"],
      github: "https://github.com/TaniCare/cloud-computing",
      liveUrl: null,
      slides: [
        {
          img: asset("image/tani/mockup.png"),
          desc: "Antarmuka aplikasi Tani Care dan alur pemindaian citra daun untuk deteksi penyakit tanaman.",
        },
      ],
    },
  ],

  otherProjects: [
    {
      id: "mbak-tembak",
      title: "Game MbakTembak",
      category: "2D Game Development",
      summary:
        "Game aksi 2D yang dikembangkan dari awal menggunakan Python. Menerapkan arsitektur Object-Oriented Programming (OOP) murni untuk perancangan game loop, sprite animasi, collision detection, dan state manager.",
      stack: ["Python", "OOP Architecture", "Pygame", "Vector Art"],
      github:
        "https://github.com/fadhilsyauqy/Tugas-Besar-Pemrograman-Berorientasi-Objek",
    },
    {
      id: "sig-gempa",
      title: "SIG Rawan Gempa Sumbar",
      category: "Geographic Information System",
      summary:
        "Sistem Informasi Geografis berbasis web yang memetakan zona rawan gempa bumi di Provinsi Sumatera Barat. Mengintegrasikan layer spasial GeoJSON, data seismik, dan manajemen koordinat untuk visualisasi publik.",
      stack: ["PHP", "JavaScript", "QGIS", "GeoJSON"],
      github:
        "https://github.com/fadhilsyauqy/Tugas-Besar-SIG-0ea4ad21036b5a566ff8300d236f6b20e033a389",
    },
    {
      id: "user-management",
      title: "Web Manajemen Pengguna & Audit IP",
      category: "Security & CRUD Application",
      summary:
        "Aplikasi web pengelolaan data pengguna dinamis yang dilengkapi sistem pelacakan IP address untuk audit keamanan akses. Menekankan sanitasi input form dan arsitektur kode OOP pada JavaScript sisi klien.",
      stack: ["PHP", "MySQL", "JavaScript OOP", "Audit Security"],
      github:
        "https://github.com/fadhilsyauqy/121140109-UAS-Pemrogaram_Web_RC",
    },
  ],

  cv: {
    fullName: "Rahmat Fadhil Syauqy.A",
    title: "INFORMATICS ENGINEERING GRADUATE | FULL-STACK & QUALITY ASSURANCE",
    status: "Fresh Graduate · Aktif Mencari Peluang Kerja",
    location: "Indonesia (WIB / UTC+7)",
    phone: "+62 812-7067-8170",
    phoneClean: "6281270678170",
    email: "rahmatfadhilsauqy08@gmail.com",
    linkedin: "https://linkedin.com/in/fadhilsyauqy08",
    github: "https://github.com/fadhilsyauqy",
    pdfUrl: asset("CV_Rahmat_Fadhil_Syauqy.pdf"),
    pdfFileName: "CV_Rahmat_Fadhil_Syauqy.A.pdf",
    summary:
      "Fresh graduate Teknik Informatika dari Institut Teknologi Sumatera (ITERA) dengan spesialisasi pada Full-Stack Web Development dan Quality Assurance (QA). Berpengalaman merancang dan menguji aplikasi web skala penuh menggunakan Next.js/React, Laravel, Node.js/Express, dan PostgreSQL/MySQL. Menerapkan standar rekayasa mutu tinggi melalui automated testing (Pest/PHPUnit dengan 120+ test suite), concurrency control (pessimistic row-level locking), sanitasi data, validasi API, serta integrasi CI/CD & cloud deployment.",
    workExperience: [
      {
        role: "Cloud Computing Cohort",
        company: "Bangkit Academy",
        location: "Bandung, Indonesia",
        period: "Sep 2024 - Jan 2025",
        type: "Program Studi Independen Bersertifikat",
        bullets: [
          "Mengimplementasikan infrastruktur Google Cloud untuk mendukung deployment aplikasi AI Tani Care dan integrasi layanan machine learning.",
          "Mengintegrasikan layanan cloud untuk kebutuhan penyimpanan, komputasi, API, dan deployment aplikasi.",
          "Berkolaborasi dalam tim lintas bidang untuk mengembangkan solusi AI yang mampu mengidentifikasi penyakit tanaman melalui citra daun dengan akurasi model hingga 90%.",
        ],
      },
      {
        role: "Data & Information Planning Staff Intern",
        company: "KPU Kota Bukittinggi",
        location: "Bukittinggi, Indonesia",
        period: "Jun 2024 - Aug 2024",
        type: "Magang / Internship",
        bullets: [
          "Mengembangkan website Sistem Laporan Kinerja Pegawai (SLKP) & Presensi berbasis Laravel 12 dan PostgreSQL yang diperkuat 120 automated test suite (723 assertions) Pest/PHPUnit.",
          "Mengimplementasikan alur verifikasi izin/cuti bertingkat (multi-tier approval), penerbitan naskah dinas PDF ber-QR Code kriptografis publik, dan audit trail forensik.",
          "Mengelola dan memperbarui data pemilih melalui sinkronisasi berkala untuk mendukung akurasi dan konsistensi data dalam penyusunan Daftar Pemilih Tetap (DPT).",
        ],
      },
    ],
    projects: [
      {
        name: "Ruang Rehat — Marketplace Akomodasi & Vacation Rental",
        description:
          "Platform marketplace akomodasi dan vacation rental modern untuk pariwisata Indonesia, dilengkapi transaksi finansial Rupiah murni, sistem escrow 24 jam, dan arsitektur UI/UX zero-blocking.",
        bullets: [
          "Membangun platform vacation rental full-stack dengan Next.js App Router, React 19, TypeScript strict mode, dan Prisma ORM.",
          "Menerapkan rekayasa Concurrency & QA: Pessimistic Row-Level Locking (SELECT ... FOR UPDATE) saat reservasi untuk mencegah double-booking, serta validasi berkas client-side RAM guard.",
          "Mengintegrasikan payment gateway Midtrans Snap terproteksi dengan recovery flow, e-voucher ber-QR Code, sistem garansi escrow 24 jam, dan lokalisasi dwibahasa 100% simetris.",
        ],
        github: "https://github.com/fadhilsyauqy/ruang-rehat-projects",
        liveUrl: "https://ruang-rehat-projects.vercel.app",
        tools: ["Next.js (App Router)", "React 19", "TypeScript", "Prisma ORM", "PostgreSQL", "Midtrans", "Tailwind CSS"],
      },
      {
        name: "Sistem Laporan Kinerja Pegawai (SLKP) & Presensi KPU Bukittinggi",
        description:
          "Platform enterprise manajemen presensi kedinasan dan pelaporan kinerja staf KPU Kota Bukittinggi berbasis Laravel 12 dengan standar SPBE.",
        bullets: [
          "Mengembangkan aplikasi enterprise presensi dan laporan kinerja berbasis Laravel 12 & PostgreSQL dengan 120 automated test cases (723 assertions) menggunakan Pest & PHPUnit.",
          "Menerapkan Role-Based Access Control (RBAC), multi-tier approval untuk izin/cuti/sakit, dan penerbitan naskah dinas resmi PDF ber-QR Code validasi publik.",
          "Membangun asynchronous queue worker untuk sinkronisasi data ke Google Sheets dengan 3-tier exponential backoff retry dan audit trail forensik.",
        ],
        github: "https://github.com/fadhilsyauqy/SLKP-KPUBukittinggi",
        tools: ["Laravel 12", "PHP 8.2+", "PostgreSQL", "Pest / PHPUnit (120 Tests)", "Tailwind CSS", "DomPDF", "PWA"],
      },
      {
        name: "Sistem POS Toko Merapi",
        description:
          "Aplikasi point-of-sale end-to-end untuk manajemen inventaris, transaksi real-time, laporan penjualan, autentikasi, dan hak akses pengguna.",
        bullets: [
          "Mengembangkan backend REST API menggunakan Express.js/Node.js dengan PostgreSQL dan Prisma ORM menggunakan pola arsitektur MVC.",
          "Mengimplementasikan manajemen inventaris, transaksi, laporan penjualan, serta role-based access untuk Admin dan Kasir.",
          "Menerapkan JWT authentication untuk keamanan akses pengguna serta mengintegrasikan Cloudinary untuk penyimpanan dan pengelolaan gambar pada aplikasi.",
        ],
        github: "https://github.com/fadhilsyauqy/POS-Toko-Merapi",
        tools: ["Express.js", "Node.js", "PostgreSQL", "Prisma", "JavaScript"],
      },
      {
        name: "Tani Care - AI Plant Disease Detection",
        description:
          "Aplikasi berbasis AI untuk mendeteksi gejala penyakit tanaman melalui analisis citra daun dan di-deploy menggunakan infrastruktur cloud.",
        bullets: [
          "Berkontribusi pada pengembangan aplikasi AI untuk mendeteksi penyakit tanaman melalui analisis citra daun dengan akurasi model hingga 90%.",
          "Mengembangkan sisi cloud computing untuk menghubungkan aplikasi dengan API machine learning dan menyiapkan kebutuhan deployment pada Google Cloud.",
          "Berkolaborasi dalam tim lintas bidang yang mencakup machine learning, mobile development, dan cloud computing.",
        ],
        github: "https://github.com/TaniCare/cloud-computing",
        tools: ["Google Cloud", "JavaScript", "Python", "REST API"],
      },
      {
        name: "SIG Rawan Gempa Sumbar",
        description:
          "Sistem Informasi Geografis interaktif untuk memetakan lokasi rawan gempa di Sumatera Barat, dilengkapi pengelolaan data spasial untuk admin dan peta visual bagi pengguna.",
        bullets: [
          "Mengembangkan fitur pemetaan lokasi rawan gempa dan pengelolaan data spasial untuk kebutuhan admin dan pengguna.",
          "Mengolah data spasial menggunakan QGIS dan mengintegrasikannya ke dalam sistem berbasis web.",
        ],
        github:
          "https://github.com/fadhilsyauqy/Tugas-Besar-SIG-0ea4ad21036b5a566ff8300d236f6b20e033a389",
        tools: ["PHP", "JavaScript", "QGIS"],
      },
      {
        name: "Web Manajemen Pengguna & Audit IP",
        description:
          "Aplikasi CRUD dengan autentikasi, integrasi database, pelacakan IP Address, dan validasi form menggunakan pendekatan OOP pada JavaScript.",
        bullets: [
          "Membangun manajemen pengguna terstruktur dengan otentikasi sesi dan pencatatan riwayat audit akses IP.",
          "Menerapkan validasi form ketat sisi klien dengan arsitektur berorientasi objek (OOP).",
        ],
        github:
          "https://github.com/fadhilsyauqy/121140109-UAS-Pemrogaram_Web_RC",
        tools: ["PHP", "MySQL", "JavaScript (OOP)"],
      },
    ],
    education: {
      degree: "Bachelor of Informatics Engineering (S1 Teknik Informatika)",
      institution: "Institut Teknologi Sumatera (ITERA)",
      location: "Lampung, Indonesia",
      gpa: "3.42 / 4.00",
      period: "Jul 2021 - Apr 2026",
      coursework:
        "Rekayasa Perangkat Lunak, Penjaminan Mutu Perangkat Lunak (QA), Pemrograman Web Full-Stack, Sistem Basis Data, serta Arsitektur Komputasi Cloud.",
    },
    organizationalExperience: [
      {
        role: "Staff Pengabdian Masyarakat",
        organization: "Himpunan Mahasiswa Informatika",
        location: "Lampung, Indonesia",
        period: "Mar 2023 - Feb 2024",
        bullets: [
          "Merancang dan melaksanakan program pengabdian masyarakat yang berfokus pada literasi digital dan solusi IT tepat guna.",
          "Membangun komunikasi dengan mitra dan stakeholder untuk mendukung kelancaran serta keberlanjutan kegiatan.",
        ],
      },
      {
        role: "Staff Ahli Divisi Olahraga",
        organization: "Ikatan Keluarga Minangkabau ITERA",
        location: "Lampung, Indonesia",
        period: "Mar 2023 - Feb 2024",
        bullets: [
          "Merancang dan mengawasi program latihan serta agenda olahraga organisasi.",
          "Mengelola kebutuhan teknis, perlengkapan, fasilitas, dan operasional kegiatan di lapangan.",
        ],
      },
    ],
    technicalSkills: [
      {
        category: "Programming Languages",
        skills: ["TypeScript", "JavaScript", "PHP", "Python", "SQL"],
      },
      {
        category: "Full-Stack Web Development",
        skills: ["Next.js (App Router)", "React.js", "Laravel", "Node.js & Express.js", "RESTful API", "Tailwind CSS", "Bootstrap"],
      },
      {
        category: "Quality Assurance & Testing",
        skills: ["Pest PHP", "PHPUnit", "Automated Testing (120+ Tests)", "API Testing (Postman)", "Concurrency & Race Condition QA", "Error Boundary & UI Resilience", "Manual & Exploratory Testing"],
      },
      {
        category: "Database & ORM",
        skills: ["PostgreSQL", "MySQL", "Prisma ORM", "Eloquent ORM"],
      },
      {
        category: "Cloud, DevOps & Architecture",
        skills: ["Google Cloud Platform", "Vercel", "Git", "GitHub", "PWA"],
      },
      {
        category: "Data & Tools",
        skills: ["Chart.js", "Microsoft Excel", "Tableau", "QGIS", "Adobe Photoshop"],
      },
    ],
  },
};
