export default function Navbar() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="text-2xl font-bold">
          TRAVEL <span className="text-emerald-700">UNBOUNDED</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="/" className="font-medium hover:text-emerald-700">
            Home
          </a>

          <a href="/about" className="font-medium hover:text-emerald-700">
            About
          </a>

          <a href="/contact" className="font-medium hover:text-emerald-700">
            Contact
          </a>
        </div>

        <a
          href="/contact"
          className="rounded-full bg-emerald-700 px-5 py-2.5 font-semibold text-white hover:bg-emerald-800"
        >
          Plan Your Trip
        </a>
      </div>
    </nav>
  );
}