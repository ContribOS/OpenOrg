import Image from "next/image";

const Home = () => {
  return (
    <div className="flex flex-col justify-between h-full w-full p-6 sm:p-10 md:p-14 max-w-[1600px] mx-auto select-none overflow-hidden">

      <Image
        src="/Background.png"
        alt="Background"
        fill
        priority
        className="object-cover pixel-image -z-20"
      />

      <div className="flex flex-col items-start text-left gap-4 sm:gap-5 pt-2">

        <div className="flex items-center">
          <span className="text-base font-mono tracking-widest uppercase text-black border-l border-black pl-2">
            OpenOrg // Contributor Archive
          </span>
        </div>

        <h1 className="font-jersey text-3xl sm:text-5xl md:text-6xl tracking-[0.14em] text-white/80 uppercase font-normal leading-[1.15]">
          The open-source <span className="text-black">cheat code</span>
        </h1>

        <p className="text-xl text-black leading-relaxed max-w-lg tracking-normal">
          When corporate roadmaps feel too confined, craft reveals itself between the lines.
          Explore active organizations, immerse yourself in open ecosystems, and let your
          thoughts take the shape of code.
        </p>

        <div className="pt-2">
          <button className="relative group inline-flex items-center justify-center px-7 py-2.5 text-zinc-100 font-mono text-xs sm:text-sm tracking-wider lowercase transition-transform hover:scale-105 active:scale-95 cursor-pointer">
            <svg
              className="absolute inset-0 w-full h-full -z-10 fill-zinc-950 drop-shadow-md"
              viewBox="0 0 200 44"
              preserveAspectRatio="none"
            >
              <path d="M6,6 Q20,3 50,4 Q100,2 150,5 Q190,4 195,8 Q198,20 196,36 Q180,41 140,39 Q80,42 40,39 Q10,41 5,36 Q2,20 6,6 Z" />
            </svg>
            <span className="relative z-10 flex items-center gap-2">
              write your first commit
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl pt-4 border-t border-black/70">

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-serif text-base uppercase tracking-widest text-zinc-900 font-semibold">
                PHANTOM 
              </span>
            </div>
            <p className="text-sm text-black leading-relaxed">
              Whispers from the terminal,<br />
              Within two hundred partner orgs,<br />
              The old gatekeeping fades away.
            </p>
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-serif text-base uppercase tracking-widest text-black font-semibold">
                RELEASE
              </span>
            </div>
            <p className="text-sm text-black leading-relaxed">
              A flash of clean commits,<br />
              Funded stipends and active triage<br />
              A free contributor takes flight.
            </p>
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-serif text-base uppercase tracking-widest text-black font-semibold">
                THOUGHT // IMPACT
              </span>
            </div>
            <p className="text-sm text-black">
              Shadows turn to pull requests,<br />
              Within every line drawn —<br />
              Whispering craft into the void.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
