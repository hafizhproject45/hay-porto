import type { PortfolioSource } from './types';

/**
 * Data mock tahap slicing, diambil dari CV pemilik. Setelah backend ada,
 * queries.ts membaca database dengan bentuk yang sama.
 */
export const portfolioSource: PortfolioSource = {
  profile: {
    name: 'Hafizh Athallah Yovanka',
    wordmark: 'Hafizh',
    role: { id: 'Full Stack Developer', en: 'Full Stack Developer' },
    headline: {
      id: 'Saya membangun sistem backend dan integrasi yang dipakai tim operasional sehari-hari, dari Bandung.',
      en: 'I build backend systems and integrations that operations teams use every day, from Bandung.',
    },
    about: {
      id: [
        'Saya pengembang full stack di Bandung. Sejak 2025 saya bekerja di PT Mitra Berlian Unggas, menyusun standar kerja backend dan membangun integrasi antara ERP perusahaan dan Odoo.',
        'Dasarnya saya dapat di SMK Negeri 4 Bandung, jurusan Software Engineering: dari aplikasi Android sampai desain dan pengembangan situs web. Sekarang saya melanjutkan kuliah di Universitas Teknologi Bandung.',
        'Sehari-hari, sebagian besar pekerjaan saya adalah menganalisis kebutuhan pengguna lalu mengubahnya menjadi sistem yang bisa mereka pakai. Saya senang terus belajar, baik dari proyek baru maupun pelatihan.',
      ],
      en: [
        'I am a full stack developer in Bandung. Since 2025 I have worked at PT Mitra Berlian Unggas, writing the backend working standards and building the integration between the company ERP and Odoo.',
        'My foundation comes from SMK Negeri 4 Bandung, where I studied Software Engineering: from Android apps to website design and development. I am now continuing my studies at Universitas Teknologi Bandung.',
        'Day to day, most of my work is analysing what users need and turning it into a system they can use. I like to keep learning, from new projects and from training alike.',
      ],
    },
    summary: {
      id: 'Full Stack Developer di Bandung. Menyusun standar kerja backend dan membangun integrasi ERP perusahaan dengan Odoo untuk keuangan, pajak, dan akuntansi. Terbiasa menganalisis kebutuhan pengguna menjadi sistem yang siap dipakai.',
      en: 'Full Stack Developer based in Bandung. Wrote the backend working standards and built the integration between the company ERP and Odoo for finance, tax, and accounting. Used to turning user requirements into systems that are ready to use.',
    },
  },
  projects: [
    {
      slug: 'integrasi-erp-odoo',
      title: {
        id: 'Integrasi ERP internal dengan Odoo',
        en: 'Internal ERP to Odoo integration',
      },
      year: 2026,
      stack: [],
      summary: {
        id: 'Membangun integrasi data dari ERP internal ke Odoo untuk modul keuangan, pajak, dan akuntansi.',
        en: 'Built the data integration from the internal ERP to Odoo for finance, tax, and accounting.',
      },
      problem: {
        id: [
          'ERP internal perusahaan dan Odoo sama-sama menyimpan data keuangan, pajak, dan akuntansi. Tanpa integrasi, data yang sama dicatat di dua tempat dan mudah tidak sinkron.',
        ],
        en: [
          'The company ERP and Odoo both hold finance, tax, and accounting data. Without an integration, the same data is recorded twice and drifts out of sync.',
        ],
      },
      work: {
        id: [
          'Menganalisis kebutuhan modul keuangan, pajak, dan akuntansi bersama pengguna.',
          'Membangun integrasi data dari ERP internal ke Odoo untuk ketiga modul tersebut.',
          'Mengubah hasil analisis menjadi alur yang dipakai pengguna dalam pekerjaan sehari-hari.',
        ],
        en: [
          'Analysed the finance, tax, and accounting requirements together with the users.',
          'Built the data integration from the internal ERP to Odoo for those three modules.',
          'Turned the analysis into flows that users rely on in their daily work.',
        ],
      },
      outcome: { id: [], en: [] },
    },
    {
      slug: 'standar-backend-mbu',
      title: { id: 'Standar backend MBU', en: 'MBU backend standards' },
      year: 2025,
      stack: [],
      summary: {
        id: 'Memimpin penyusunan standar backend agar mengikuti praktik terbaik, komponennya bisa dipakai ulang, dan tim mudah bekerja bersama.',
        en: 'Led the backend standards so the codebase follows best practice, stays reusable, and is easy for the team to work on together.',
      },
      problem: {
        id: [
          'Kode backend dikerjakan beberapa orang sekaligus. Tanpa standar bersama, cara menulis, menamai, dan menyusun modul berbeda di tiap bagian, dan komponen sulit dipakai ulang.',
        ],
        en: [
          'Several people work on the backend at once. Without a shared standard, the way modules are written, named, and structured differs from part to part, and components are hard to reuse.',
        ],
      },
      work: {
        id: [
          'Memimpin penyusunan standar kerja backend untuk tim.',
          'Menetapkan praktik terbaik agar komponen bisa dipakai ulang di banyak modul.',
          'Menyusun aturan bersama supaya anggota tim mudah bekerja di basis kode yang sama.',
        ],
        en: [
          'Led the work on the backend standards for the team.',
          'Set best practices so components can be reused across many modules.',
          'Wrote shared rules so team members can work in the same codebase with ease.',
        ],
      },
      outcome: { id: [], en: [] },
    },
  ],
  experience: [
    {
      id: 'mbu-full-stack',
      company: 'PT Mitra Berlian Unggas',
      role: { id: 'Pengembang Full Stack', en: 'Full Stack Developer' },
      start: { year: 2025, month: 3 },
      end: null,
      points: {
        id: [
          'Mengembangkan standar kerja backend.',
          'Mengembangkan sistem yang mengintegrasikan ERP perusahaan dengan Odoo.',
          'Menganalisis kebutuhan menjadi sistem yang dapat digunakan pengguna.',
        ],
        en: [
          'Developed the backend working standards.',
          'Built systems that integrate the company ERP with Odoo.',
          'Analysed requirements and turned them into systems users can work with.',
        ],
      },
    },
    {
      id: 'mbu-backend',
      company: 'PT Mitra Berlian Unggas',
      role: { id: 'Pengembang Backend', en: 'Backend Developer' },
      start: { year: 2025, month: 8 },
      end: null,
      points: {
        id: [
          'Mengembangkan standar kerja backend.',
          'Mengembangkan sistem yang mengintegrasikan ERP perusahaan dengan Odoo.',
          'Menganalisis kebutuhan menjadi sistem yang dapat digunakan pengguna.',
        ],
        en: [
          'Developed the backend working standards.',
          'Built systems that integrate the company ERP with Odoo.',
          'Analysed requirements and turned them into systems users can work with.',
        ],
      },
    },
    {
      id: 'vision-media-mobile',
      company: 'PT Vision Media Creative',
      role: { id: 'Pengembang Mobile', en: 'Mobile Developer' },
      start: { year: 2024, month: 5 },
      end: { year: 2024, month: 7 },
      points: {
        id: [
          'Mengembangkan standar kerja pengembangan mobile.',
          'Menganalisis kebutuhan menjadi sistem yang dapat digunakan pengguna.',
        ],
        en: [
          'Developed the mobile development working standards.',
          'Analysed requirements and turned them into systems users can work with.',
        ],
      },
    },
  ],
  education: [
    {
      id: 'utb',
      school: 'Universitas Teknologi Bandung',
      program: { id: 'Mahasiswa aktif', en: 'Currently enrolled' },
      start: null,
      end: null,
      points: { id: [], en: [] },
    },
    {
      id: 'smkn-4-bandung',
      school: 'SMKN 4 Bandung',
      program: { id: 'Software Engineering', en: 'Software Engineering' },
      start: { year: 2021, month: 7 },
      end: { year: 2024, month: 6 },
      points: {
        id: ['Aktif berorganisasi.'],
        en: ['Active in student organizations.'],
      },
    },
  ],
  organizations: [
    {
      id: 'dkr-lengkong',
      organization: {
        id: 'Dewan Kerja Ranting Lengkong (Pramuka)',
        en: 'Dewan Kerja Ranting Lengkong (Scouts)',
      },
      role: { id: 'Ketua', en: 'Chair' },
      start: { year: 2022, month: 11 },
      end: { year: 2025, month: 11 },
      points: { id: [], en: [] },
    },
  ],
  skills: [
    { id: 'Kerja tim', en: 'Teamwork' },
    { id: 'Analitis', en: 'Analytical skills' },
    { id: 'Berbicara di depan umum', en: 'Public speaking' },
    { id: 'Komunikasi', en: 'Communication' },
    { id: 'Presentasi', en: 'Presentation skills' },
  ],
  contact: {
    email: 'hafizh.project45@gmail.com',
    phone: { display: '+62 851 7543 5207', href: 'tel:+6285175435207' },
    city: { id: 'Bandung, Jawa Barat', en: 'Bandung, West Java' },
    links: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/hafizhproject45',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/hafizh-ay/',
      },
    ],
  },
};
