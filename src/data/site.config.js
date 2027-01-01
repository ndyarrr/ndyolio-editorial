/**
 * Konfigurasi utama portofolio Ndyolio.
 * Cukup edit file ini untuk mengubah data profil, skill, project, dan kontak
 * tanpa perlu mengutak-atik komponen .astro satu per satu.
 */

export const siteConfig = {
  brand: {
    name: 'Ndyolio',
    mark: 'Nd',
    copyrightYear: 2026,
  },

  profile: {
    firstName: 'Fandy',
    middleName: 'Ahmad',
    lastName: 'Riyanto',
    fullName: 'Fandy Ahmad Riyanto',
    location: 'Ngunut, Tulungagung, Indonesia',
    role: 'Software Development · Web Technologies',
    heroTagline:
      "I'm a passionate developer with a strong interest in creating innovative web applications.",
    welcomeTitle: 'Welcome',
    welcomeSubtitle: 'To My Portfolio',
    portraitSrc: '/assets/profile.png', // Isi contoh: '/images/profile.png' jika foto asli sudah siap. Jika kosong, tampil siluet SVG.
    portraitAlt: 'Black and white portrait of Fandy Ahmad Riyanto',
    aboutPhoto: {
      src: '/assets/about/mono.png', // Isi dengan URL gambar, contoh: '/assets/about-photo.jpg' (file di public/assets/)
      alt: 'Photo of Fandy Ahmad Riyanto',
      placeholderLabel: "Image doesn't upload",
    },
    aboutAccentPhoto: {
      src: '', // Isi dengan URL gambar aksen, contoh: '/assets/about-accent.jpg'
      alt: 'About section accent photo',
      placeholderLabel: "Image doesn't upload",
    },
    cvPdfUrl: '', // Isi contoh: '/cv-fandy.pdf' jika file PDF asli sudah ada di folder public/
    aboutGreeting: "Hello, I'm Fandy.",
    aboutLead: 'A developer driven by curiosity and creativity.',
    aboutBio:
      "I'm a student developer passionate about technology and software development. I enjoy turning ideas into useful applications, exploring new technologies, and building things that solve real problems.",
  },

  skills: [
    {
      id: 'react',
      label: 'React',
      icon: 'react',
      category: 'Frontend UI',
      note: 'Building interactive web interfaces and reusable component systems.',
    },
    {
      id: 'flutter',
      label: 'Flutter',
      icon: 'flutter',
      category: 'Mobile Apps',
      note: 'Cross-platform mobile apps with smooth layouts and responsive controls.',
    },
    {
      id: 'astro',
      label: 'Astro',
      icon: 'astro',
      category: 'Web Architecture',
      note: 'Fast, content-focused websites with crisp typography and clean structure.',
    },
    {
      id: 'typescript',
      label: 'TypeScript',
      icon: 'typescript',
      category: 'Application Logic',
      note: 'Type-safe frontend and tooling code for maintainable software projects.',
    },
    {
      id: 'laravel',
      label: 'Laravel',
      icon: 'laravel',
      category: 'Backend Framework',
      note: 'Robust PHP backend APIs, authentication, and full-stack web applications.',
    },
    {
      id: 'linux',
      label: 'Linux',
      icon: 'linux',
      category: 'Operating System',
      note: 'Daily command-line workflow, server environments, and shell scripting.',
    },
    {
      id: 'mysql',
      label: 'MySQL',
      icon: 'mysql',
      category: 'Database',
      note: 'Relational schema design, SQL queries, and reliable data persistence.',
    },
    {
      id: 'dotnet',
      label: '.NET',
      icon: 'dotnet',
      category: 'Software Platform',
      note: 'Building structured desktop, web, and backend services with C# and .NET.',
    },
  ],

  /**
   * Ubin kolase di section Skills (baris atas & bawah bergerak berlawanan arah).
   * Ganti field `image` dengan path file di folder public/ (contoh: '/images/skill-1.jpg')
   * jika gambar asli sudah siap. Jika kosong, akan tampil "Image doesn't upload".
   */
  skillCollageTop: [
    { id: 'top-1', skill: 'linux', label: "Image doesn't upload", tag: '', tone: 'var(--tile-3)', onTone: '#1b1a18', image: '/assets/projects/sddm/classic.png' },
    { id: 'top-2', skill: 'flutter', label: "Image doesn't upload", tag: '', tone: 'var(--tile-1)', onTone: '#f5f2ec', image: '' },
    { id: 'top-3', skill: 'astro', label: "Image doesn't upload", tag: '', tone: 'var(--tile-5)', onTone: '#ffffff', image: '' },
    { id: 'top-4', skill: 'typescript', label: "Image doesn't upload", tag: '', tone: 'var(--tile-4)', onTone: '#f5f2ec', image: '' },
  ],

  skillCollageBottom: [
    { id: 'bot-1', skill: 'typescript', label: "Image doesn't upload", tag: '', tone: 'var(--tile-4)', onTone: '#f5f2ec', image: '' },
    { id: 'bot-2', skill: 'react', label: "Image doesn't upload", tag: '', tone: 'var(--tile-2)', onTone: '#f5f2ec', image: '' },
    { id: 'bot-3', skill: 'astro', label: "Image doesn't upload", tag: '', tone: 'var(--tile-6)', onTone: '#f5f2ec', image: '' },
    { id: 'bot-4', skill: 'flutter', label: "Image doesn't upload", tag: '', tone: 'var(--tile-3)', onTone: '#1b1a18', image: '' },
  ],

  /**
   * Daftar project untuk carousel di section Project.
   * Tambahkan item project asli Anda ke dalam array `projects` di bawah ini.
   *
   * Contoh format setup project:
   * {
   *   id: 'project-1',
   *   title: 'Judul Project Asli',
   *   category: 'Web', // Opsional untuk filter di halaman /projects
   *   description: 'Deskripsi singkat project Anda',
   *   date: 'Desember 2026',
   *   role: 'Web Developer',
   *   stack: ['Astro', 'TypeScript', 'CSS'],
   *   details: 'Penjelasan lengkap tentang tujuan, fitur, dan hasil project.',
   *   coverImage: '/images/project-1.jpg', // Simpan gambar di folder public/images/
   *   demoUrl: 'https://contoh-demo.com',
   *   repoUrl: 'https://github.com/username/repo',
   * },
   */
  projects: [
    {
      id: 'project-1',
      title: 'Ndynamically SDDM',
      category: 'SDDM', // Opsional untuk filter di halaman /projects
      description: 'I created an SDDM that features 4 wallpaper modes.',
      date: 'December 19, 2026',
      role: 'QML UI Developer',
      stack: ['QML', 'Qt Quick', 'Ffmpeg', 'JavaScript'],
      details: 'An SDDM login theme featuring 4 selectable wallpaper modes built with QML and Qt Quick.',
      coverImage: '/assets/projects/sddm/material-you.png', // Simpan gambar di folder public/images/
      // demoUrl: 'https://contoh-demo.com',
      repoUrl: 'https://github.com/ndyarrr/ndynamically-sddm',
    },
    {
      id: 'project-2',
      title: 'Ndyolio Portofolio',
      category: 'Web', // Opsional untuk filter di halaman /projects
      description: 'An editorial-themed portfolio built using Astro',
      date: 'December 28, 2026',
      role: 'Web Developer',
      stack: ['Astro', 'TypeScript', 'CSS'],
      details: 'An editorial-themed portfolio website built with Astro, featuring interactive parallax and a pixel raptor mini game.',
      coverImage: '/assets/projects/web/ndyolio/ndyolio.png', // Simpan gambar di folder public/images/
      demoUrl: 'https://ndyolio.my.id',
      repoUrl: 'https://github.com/ndyarrr/ndyolio-editorial',
    },
  ],

  contact: {
    heading: "LET'S CONNECT!!",
    subtitle: 'Find me on the following platforms to collaborate or simply say hello.',
    email: 'itzfanzzzzz@gmail.com', // Isi email asli Anda, contoh: 'fandy@domain.com'
    topics: ['Project', 'Collaboration', 'Say Hello'],
    socials: [
      {
        id: 'instagram',
        name: 'Instagram',
        handle: 'Not set yet',
        url: '', // Isi contoh: 'https://instagram.com/username'
        icon: 'instagram',
      },
      {
        id: 'github',
        name: 'GitHub',
        handle: 'ndyarrr',
        url: 'https://github.com/ndyarrr', // Isi contoh: 'https://github.com/username'
        icon: 'github',
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        handle: 'Not set yet',
        url: '', // Isi contoh: 'https://linkedin.com/in/username'
        icon: 'linkedin',
      },
    ],
  },
};
