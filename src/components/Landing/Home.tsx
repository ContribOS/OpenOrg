import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const Home = () => {
  return (
    <div className="relative flex flex-col justify-between min-h-dvh w-full px-6 pt-20 sm:px-10 sm:pt-24 md:px-14 md:pt-24 max-w-[1600px] mx-auto select-none overflow-hidden">

      <Image
        src="/Background.png"
        alt="Background"
        fill
        priority
        className="object-cover pixel-image -z-20"
      />
      <div className="flex-1 w-full flex justify-between gap-6 sm:gap-10 md:gap-14">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-start text-left gap-4 sm:gap-5 pt-2">

            <div className="flex items-center">
              <span className="text-base font-mono tracking-widest uppercase text-white border-l border-white/90 bg-black px-2 py-1 pl-2">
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

            <div className="pt-2 gap-4 flex flex-col sm:flex-row">
              <button className="relative flex group gap-4 px-4 py-2 rounded-2xl bg-gray-200 transition-color hover:bg-gray-100 duration-200 cursor-pointer">
                <span className="relative z-10 flex items-center font-mono text-base font-bold">
                  Start Exploring
                </span>
                <ArrowUpRight className="w-6 h-6 text-white bg-black/90 rounded-2xl p-1" />
              </button>

              <button className="relative group inline-flex items-center justify-center px-7 py-2.5 text-white font-mono text-xs sm:text-sm tracking-wider lowercase transition-transform hover:scale-105 active:scale-95 cursor-pointer">
                <svg
                  className="absolute inset-0 w-full h-full -z-10 fill-black drop-shadow-md"
                  viewBox="0 0 200 44"
                  preserveAspectRatio="none"
                >
                  <path d="M6,6 Q20,3 50,4 Q100,2 150,5 Q190,4 195,8 Q198,20 196,36 Q180,41 140,39 Q80,42 40,39 Q10,41 5,36 Q2,20 6,6 Z" />
                </svg>
                <span className="relative z-10 flex items-center gap-2">
                  Learn More
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl pt-4 border-t border-black/70">

              <div className="flex flex-col text-left">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-jersey text-base uppercase tracking-widest text-zinc-900">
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
                  <span className="font-jersey text-base uppercase tracking-widest text-zinc-900">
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
                  <span className="font-jersey text-base uppercase tracking-widest text-zinc-900">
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
        <div className="hidden h-132 w-[30vw] lg:flex flex-col justify-between bg-black text-white p-6">
          <div className="flex flex-col gap-3 pt-6">
            HIII
          </div>
        </div>  
      </div>

      <footer className="text-center text-xs font-mono text-white/75 py-1.5 shrink-0">
        OpenOrg • All Open Source Organizations Here • ContribOS
      </footer>
    </div>
  );
};

export default Home;
