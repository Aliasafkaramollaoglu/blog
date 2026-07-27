export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        <a href="/" className="text-xl font-semibold tracking-wide">
          Ali Asaf
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-700">

          <a href="#about" className="hover:text-black transition">
            About
          </a>

          <a href="#research" className="hover:text-black transition">
            Research
          </a>

          <a href="#books" className="hover:text-black transition">
            Books
          </a>

          <a href="#publications" className="hover:text-black transition">
            Publications
          </a>

          <a href="#contact" className="hover:text-black transition">
            Contact
          </a>

        </nav>

        <button className="rounded-lg border px-4 py-2 text-sm">
          TR
        </button>

      </div>
    </header>
  );
}