'use client';

import { useState } from 'react';

export default function Hero() {
  const [lang, setLang] = useState<'en' | 'tr'>('en');

  // Örnek blog yazıları listesi (dilediğin zaman buraya yenilerini ekleyebilirsin)
  const posts = [
    {
      id: 1,
      titleEn: 'Foundations of Intentional Deterministic Ontology',
      titleTr: 'Yönelimsel Deterministik Ontoloji’nin Temelleri',
      date: '2026-06-15',
      summaryEn: 'An introductory look into the foundational mechanics of YDO and the structural direction of being.',
      summaryTr: 'YDO’nun temel mekanizmalarına ve varlığın yapısal yönelimine giriş niteliğinde bir bakış.',
    },
    {
      id: 2,
      titleEn: 'Cognitive Architecture and NOESIS',
      titleTr: 'Bilişsel Mimari ve NOESIS',
      date: '2026-05-28',
      summaryEn: 'Exploring systemic cognitive organization and psychological optimization through a formal framework.',
      summaryTr: 'Biçimsel bir çerçeve üzerinden sistemik bilişsel organizasyon ve psikolojik optimizasyonun incelenmesi.',
    },
  ];

  return (
    <>
      {/* Üst Navigasyon Çubuğu (Navbar & Dil Seçimi) */}
      <div className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-8 py-4 flex justify-between items-center">
          <span className="text-sm font-semibold tracking-wider">
            {lang === 'en' ? 'ALI ASAF KARAMOLLAOĞLU' : 'ALİ ASAF KARAMOLLAOĞLU'}
          </span>

          {/* Menü Bağlantıları */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
            <a href="#home" className="hover:text-black transition">
              {lang === 'en' ? 'Home' : 'Ana Sayfa'}
            </a>
            <a href="#about" className="hover:text-black transition">
              {lang === 'en' ? 'About' : 'Hakkımda'}
            </a>
            <a href="#research" className="hover:text-black transition">
              {lang === 'en' ? 'Research' : 'Araştırma'}
            </a>
            <a href="#publications" className="hover:text-black transition">
              {lang === 'en' ? 'Publications' : 'Yayınlar'}
            </a>
            <a href="#books" className="hover:text-black transition">
              {lang === 'en' ? 'Books' : 'Kitaplar'}
            </a>
            <a href="#blog" className="hover:text-black transition">
              {lang === 'en' ? 'Blog' : 'Blog'}
            </a>
            <a href="#contact" className="hover:text-black transition">
              {lang === 'en' ? 'Contact' : 'İletişim'}
            </a>
          </nav>

          <div className="flex items-center gap-2 bg-neutral-100 p-1 rounded-xl">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                lang === 'en' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('tr')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                lang === 'tr' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'
              }`}
            >
              TR
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="mx-auto flex min-h-[85vh] max-w-7xl items-center px-8" id="home">
        <div>
          <div className="flex flex-col gap-1">
            <p className="uppercase tracking-[0.35em] text-neutral-500 text-sm font-semibold">
              {lang === 'en' ? 'Independent Researcher' : 'Bağımsız Araştırmacı'}
            </p>
            <p className="text-xs text-neutral-400">
              {lang === 'en'
                ? 'Cognitive Science • Philosophy • Psychology • Intentional Deterministic Ontology'
                : 'Bilişsel Bilim • Felsefe • Psikoloji • Yönelimsel Deterministik Ontoloji'}
            </p>
          </div>

          <h1 className="mt-6 text-7xl font-bold leading-tight">
            Ali Asaf
            <br />
            Karamollaoğlu
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-neutral-600">
            {lang === 'en'
              ? 'Independent researcher born in 2010 in Erzurum, working at the intersection of cognitive science, philosophy, and psychology. Developer of Intentional Deterministic Ontology (YDO) and the Psychological Optimization Model (POM / NOESIS).'
              : '2010 Erzurum doğumlu bağımsız araştırmacı; bilişsel bilim, felsefe ve psikoloji kesişiminde çalışmalar yürütmektedir. Yönelimsel Deterministik Ontoloji (YDO) ve Psikolojik Optimizasyon Modeli\'nin (POM / NOESIS) geliştiricisidir.'}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#books"
              className="rounded-xl bg-black px-6 py-4 text-white text-sm font-medium transition hover:bg-neutral-800"
            >
              {lang === 'en' ? 'View Book' : 'Kitabı İncele'}
            </a>

            <a
              href="#research"
              className="rounded-xl border border-neutral-300 px-6 py-4 text-sm font-medium transition hover:bg-neutral-50"
            >
              {lang === 'en' ? 'View Research' : 'Araştırmaları İncele'}
            </a>
          </div>

          <div className="mt-4">
            <a href="#about" className="text-sm font-medium text-neutral-600 hover:text-black transition">
              {lang === 'en' ? 'About Me →' : 'Hakkımda →'}
            </a>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="mx-auto max-w-7xl px-8 py-16" id="research">
        <h2 className="text-3xl font-bold tracking-tight mb-12">
          {lang === 'en' ? 'Research Areas' : 'Araştırma Alanları'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
            <h3 className="text-xl font-semibold mb-3">
              {lang === 'en' ? 'Cognitive Science' : 'Bilişsel Bilim'}
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              {lang === 'en'
                ? 'Exploring mental operations, cognitive architectures, and the structural foundations of intelligence.'
                : 'Zihinsel operasyonları, bilişsel mimarileri ve zekanın yapısal temellerini incelemektedir.'}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
            <h3 className="text-xl font-semibold mb-3">
              {lang === 'en' ? 'Philosophy' : 'Felsefe'}
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              {lang === 'en'
                ? 'Investigating ontological systems, reality frameworks, and foundational inquiry.'
                : 'Ontolojik sistemleri, gerçeklik çerçevelerini ve temel sorgulamaları araştırmaktadır.'}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
            <h3 className="text-xl font-semibold mb-3">
              {lang === 'en' ? 'Psychology' : 'Psikoloji'}
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              {lang === 'en'
                ? 'Studying psychological frameworks, mental optimization, and structural alignment models.'
                : 'Psikolojik çerçeveleri, zihinsel optimizasyonu ve yapısal uyum modellerini incelemektedir.'}
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
            <h3 className="text-xl font-semibold mb-3">
              {lang === 'en' ? 'Ontological Systems' : 'Ontolojik Sistemler'}
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              {lang === 'en'
                ? 'Developing advanced systematic structures such as Intentional Deterministic Ontology (YDO).'
                : 'Yönelimsel Deterministik Ontoloji (YDO) gibi gelişmiş sistematik yapılar geliştirmektedir.'}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="mx-auto max-w-7xl px-8 py-16">
        <h2 className="text-3xl font-bold tracking-tight mb-12">
          {lang === 'en' ? 'Featured Work' : 'Öne Çıkan Çalışmalar'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-black bg-white p-8">
            <h3 className="text-xl font-semibold mb-3">
              {lang === 'en' ? 'Intentional Deterministic Ontology (YDO)' : 'Yönelimsel Deterministik Ontoloji (YDO)'}
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              {lang === 'en'
                ? 'An original framework formulated to examine deterministic processes and intentional structures as core components of existence.'
                : 'Deterministik süreçleri ve yönelimsel yapıları varoluşun temel bileşenleri olarak incelemek üzere formüle edilmiş orijinal bir çerçeve.'}
            </p>
          </div>
          <div className="rounded-2xl border border-black bg-white p-8">
            <h3 className="text-xl font-semibold mb-3">
              {lang === 'en' ? 'Psychological Optimization Model (POM / NOESIS)' : 'Psikolojik Optimizasyon Modeli (POM / NOESIS)'}
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              {lang === 'en'
                ? 'A specialized cognitive and psychological model designed for systemic optimization, structural order, and analytical cognition.'
                : 'Sistematik optimizasyon, yapısal düzen ve analitik biliş için tasarlanmış özel bir bilişsel ve psikolojik model.'}
            </p>
          </div>
        </div>
      </section>

      {/* Books */}
      <section className="mx-auto max-w-7xl px-8 py-16" id="books">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          {lang === 'en' ? 'Books' : 'Kitaplar'}
        </h2>
        <p className="text-neutral-600 mb-12">
          {lang === 'en'
            ? 'Published monographs and long-form theoretical treatises.'
            : 'Yayınlanmış monografiler ve uzun soluklu teorik eserler.'}
        </p>

        <div className="grid grid-cols-1 gap-8">
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-sm">
            {/* Kitap Kapağı Alanı */}
            <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center">
              <div className="w-48 h-72 rounded-xl bg-neutral-100 border border-neutral-200 flex flex-col items-center justify-center p-4 text-center shadow-inner overflow-hidden relative">
                <img
                  src="/kapak.jpeg"
                  alt="Yönelim Ontolojisi"
                  className="w-full h-full object-cover rounded-lg shadow-md"
                />
              </div>
            </div>

            {/* Kitap Bilgileri */}
            <div className="w-full md:w-2/3 flex flex-col items-start">
              <span className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800 mb-4 tracking-wide uppercase">
                {lang === 'en' ? 'Published Work • KDY' : 'Yayınlanmış Eser • KDY'}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Yönelim Ontolojisi
              </h3>
              <p className="text-sm font-medium text-neutral-500 mb-4">
                {lang === 'en' ? 'Varlığın Yönelimi ve Tedrici Oluş' : 'Varlığın Yönelimi ve Tedrici Oluş'}
              </p>
              <p className="text-neutral-600 leading-relaxed mb-4">
                {lang === 'en'
                  ? 'Why does human search for truth? Perhaps because human is a being directed toward truth. Every knowledge calls for a more encompassing knowledge, every answer for a deeper question, every meaning for a greater wholeness. This work treats this orientation not as a psychological tendency, but as an ontological principle regarding the fundamental structure of being.'
                  : 'İnsan hakikati neden arar? Belki de insan, hakikate yönelen bir varlık olduğu için. Her bilgi daha kuşatıcı bir bilgiyi, her cevap daha derin bir soruyu, her anlam daha büyük bir bütünlüğü çağırır. Bu eser, bu yönelimi psikolojik bir eğilim olarak değil, varlığın temel yapısına ilişkin ontolojik bir ilke olarak ele alır.'}
              </p>
              <p className="text-xs text-neutral-400 mb-6 font-mono">
                ISBN: 9786253637804
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://www.kitapyurdu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-black px-5 py-3 text-white text-sm font-medium transition hover:bg-neutral-800"
                >
                  {lang === 'en' ? 'Kitapyurdu Doğrudan Yayıncılık' : 'Kitapyurdu Doğrudan Yayıncılık'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="mx-auto max-w-7xl px-8 py-16" id="publications">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          {lang === 'en' ? 'Publications' : 'Yayınlar'}
        </h2>
        <p className="text-neutral-600 mb-8">
          {lang === 'en'
            ? 'Peer-reviewed papers, articles and academic preprints.'
            : 'Hakemli makaleler, yazılar ve akademik ön baskılar.'}
        </p>
        <div className="grid grid-cols-1 gap-6">
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
            <span className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800 mb-3 tracking-wide uppercase">
              {lang === 'en' ? 'Academic Preprint • In Progress' : 'Akademik Ön Baskı • Çalışma Aşamasında'}
            </span>
            <h3 className="text-xl font-semibold mb-2">
              NOESIS: A Theory of Cognition and Cognitive Organization
            </h3>
            <p className="text-neutral-600 leading-relaxed mb-4">
              {lang === 'en'
                ? 'An ongoing academic paper exploring systemic cognitive organization and theoretical cognitive architectures.'
                : 'Sistematik bilişsel organizasyonu ve teorik bilişsel mimarileri inceleyen devam eden bir akademik makale çalışması.'}
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
            <span className="inline-block px-3 py-1 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-800 mb-3 tracking-wide uppercase">
              {lang === 'en' ? 'Philosophical Inquiry • In Progress' : 'Felsefi Çalışma • Çalışma Aşamasında'}
            </span>
            <h3 className="text-xl font-semibold mb-2">
              From Doubt to Being: An Ontological Inquiry into the Foundations of Truth
            </h3>
            <p className="text-neutral-600 leading-relaxed mb-4">
              {lang === 'en'
                ? 'An ontological inquiry examining the transition from radical doubt to the structural foundations of truth and existence.'
                : 'Radikal şüpheden hakikat ve varlığın yapısal temellerine geçişi inceleyen ontolojik bir sorgulama çalışması.'}
            </p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="mx-auto max-w-7xl px-8 py-16" id="blog">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          {lang === 'en' ? 'Blog' : 'Blog'}
        </h2>
        <p className="text-neutral-600 mb-8">
          {lang === 'en'
            ? 'Short essays, notes, and reflections on philosophy and science.'
            : 'Felsefe ve bilim üzerine kısa denemeler, notlar ve düşünceler.'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-neutral-400 mb-2 block">{post.date}</span>
                <h3 className="text-xl font-semibold mb-3">
                  {lang === 'en' ? post.titleEn : post.titleTr}
                </h3>
                <p className="text-neutral-600 leading-relaxed mb-6">
                  {lang === 'en' ? post.summaryEn : post.summaryTr}
                </p>
              </div>
              <span className="text-sm font-medium text-black inline-flex items-center gap-1">
                {lang === 'en' ? 'Read more →' : 'Devamını oku →'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-8 py-16" id="about">
        <h2 className="text-3xl font-bold tracking-tight mb-6">
          {lang === 'en' ? 'About' : 'Hakkımda'}
        </h2>
        <p className="max-w-3xl text-lg text-neutral-700 leading-relaxed">
          {lang === 'en'
            ? 'Ali Asaf Karamollaoğlu is an independent researcher born in 2010 in Erzurum, working at the intersection of cognitive science, philosophy, and psychology. He is the developer of Intentional Deterministic Ontology (YDO) and the Psychological Optimization Model (POM / NOESIS).'
            : 'Ali Asaf Karamollaoğlu, 2010 yılında Erzurum\'da doğmuş bağımsız bir araştırmacıdır; bilişsel bilim, felsefe ve psikoloji kesişiminde çalışmalar yürütmektedir. Yönelimsel Deterministik Ontoloji (YDO) ve Psikolojik Optimizasyon Modeli\'nin (POM / NOESIS) geliştiricisidir.'}
        </p>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-7xl px-8 py-16" id="contact">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          {lang === 'en' ? 'Contact' : 'İletişim'}
        </h2>
        <p className="text-neutral-600 mb-8">
          {lang === 'en'
            ? 'Get in touch for academic collaborations, inquiries, or discussions.'
            : 'Akademik iş birlikleri, sorular veya tartışmalar için iletişime geçin.'}
        </p>
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8 flex flex-col gap-4">
          <p className="text-neutral-700">
            Email: <span className="font-medium text-black">asafk9528@gmail.com</span>
          </p>
          <p className="text-neutral-700">
            ORCID:{' '}
            <a
              href="https://orcid.org/0009-0003-5292-0044"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-black underline hover:text-neutral-600"
            >
              0009-0003-5292-0044
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-7xl px-8 py-12 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm font-semibold">© 2026 Ali Asaf Karamollaoğlu</p>
        <p className="text-sm text-neutral-500">
          {lang === 'en'
            ? 'Research in cognitive science, philosophy, and psychology.'
            : 'Bilişsel bilim, felsefe ve psikoloji alanında araştırmalar.'}
        </p>
      </footer>
    </>
  );
}