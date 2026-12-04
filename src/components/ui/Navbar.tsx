import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full flex justify-center items-start select-none pointer-events-none">
      <svg className="h-14 w-8 fill-black shrink-0 hidden md:block pointer-events-auto" viewBox="0 0 32 56">
        <path d="M0 0 C16 0 16 56 32 56 L32 0 Z" />
      </svg>

      <nav className="h-14 bg-black border-b-2 border-b-white/20 px-6 flex items-center justify-between gap-6 sm:gap-8 rounded-b-2xl md:rounded-none pointer-events-auto">
        
        <Link href="/" className="flex items-center group">
          <span className="font-jersey text-2xl text-white tracking-wide">
            OpenOrg
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6 text-sm text-zinc-300">
          <Link href="/" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <span>Home</span>
          </Link>
          <Link href="#about" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <span>About</span>
          </Link>
          <Link href="#events" className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
            <span>Events</span>
          </Link>
          <Link href="#sponsors" className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
            <span>Sponsors</span>
          </Link>
          <Link href="#pricing" className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
            <span>Pricing</span>
          </Link>
        </div>

        <div className="flex items-center text-sm text-zinc-300">
          <div className="hidden sm:block h-4 w-px bg-white/20" />

          <Link href="/login" className="hidden xs:inline hover:text-white transition-colors">
            Log in
          </Link>
          <Link
            href="/signup"
            className="bg-white text-black font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full hover:bg-zinc-200 transition-colors shadow-sm"
          >
            Sign up
          </Link>
        </div>
      </nav>

      <svg className="h-14 w-8 fill-black shrink-0 -scale-x-100 hidden md:block pointer-events-auto" viewBox="0 0 32 56">
        <path d="M0 0 C16 0 16 56 32 56 L32 0 Z" />
      </svg>
    </header>
  );
}
