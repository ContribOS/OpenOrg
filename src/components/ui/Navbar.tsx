
import Link from "next/dist/client/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="mx-auto flex h-12 w-full max-w-6xl items-center justify-between gap-2 border-2 border-black bg-white py-7 px-6 shadow-[4px_4px_0px_#000]">
      <Link href="/" className="flex items-center">
        <span className="text-4xl font-jersey tracking-tight text-black">
          OpenOrg
        </span>
      </Link>

      <div className="hidden items-center gap-8 text-sm font-bold text-gray-700 md:flex">
        <a href="#organizations" className="transition-colors hover:text-violet-600">
          Organizations
        </a>
        <a href="#about" className="transition-colors hover:text-violet-600">
          About
        </a>
      </div>

      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className="border-2 border-black bg-violet-600 px-4 py-2 text-sm font-black text-white shadow-[3px_3px_0px_#000] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
      >
        GitHub
      </a>
    </nav>
  );
};

export default Navbar;
