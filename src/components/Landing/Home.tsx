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
      <div className="flex-1 w-full flex items-center justify-between gap-6 sm:gap-10 md:gap-14">
        <div className="flex flex-col justify-between gap-5 lg:min-h-132">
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
                <span className="relative z-10 flex items-center font-mono text-base font-bold text-background">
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
                <p className="text-sm text-black leading-relaxed">
                  Shadows turn to pull requests,<br />
                  Within every line drawn —<br />
                  Whispering craft into the void.
                </p>
              </div>
            </div>
          </div>
        </div>  
        <div className="hidden h-132 w-[30vw] min-w-85 lg:flex flex-col justify-between bg-[#0E0F10] text-white border-4 border-black shadow-[8px_8px_0px_0px_#000000] rounded-none">

          <div className="flex items-center justify-between bg-black px-4 py-2.5 border-b-4 border-zinc-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-400 inline-block" />
              <span className="font-jersey text-lg tracking-widest uppercase text-white">
                FIELD GUIDE
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-zinc-700 inline-block" />
              <span className="w-2.5 h-2.5 bg-zinc-700 inline-block" />
              <span className="w-2.5 h-2.5 bg-orange-500 inline-block" />
            </div>
          </div>

          <div className="flex flex-col gap-2.5 p-4 my-auto">
            <div className="p-3 bg-zinc-900 border-2 border-zinc-700">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-7 h-7 bg-black border border-zinc-700 flex items-center justify-center shrink-0">
                  <Image src="/Gsoc.svg" alt="GSoC" width={18} height={18} className="pixel-image" />
                </div>
                <p className="font-jersey text-lg tracking-wider text-white leading-none">
                  GOOGLE SUMMER OF CODE
                </p>
              </div>
              <p className="font-mono text-[11px] text-zinc-300 leading-relaxed">
                Annual global program by Google where contributors spend 12+ weeks writing code for mentored open-source orgs.
              </p>
            </div>

            <div className="p-3 bg-zinc-900 border-2 border-zinc-700">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-10 h-6 bg-white border border-zinc-700 flex items-center justify-center px-1 shrink-0">
                  <Image src="/LFX.svg" alt="LFX" width={32} height={12} className="object-contain" />
                </div>
                <p className="font-jersey text-lg tracking-wider text-white leading-none">
                  LFX MENTORSHIP
                </p>
              </div>
              <p className="font-mono text-[11px] text-zinc-300 leading-relaxed">
                Linux Foundation program pairing developers with CNCF, Kubernetes, and cloud-native maintainers.
              </p>
            </div>

            <div className="p-3 bg-black border-2 border-zinc-800 font-mono text-[11px] text-zinc-300 space-y-1.5">
              <p className="text-orange-400 font-bold uppercase tracking-wider text-[10px]">
                HOW TO START CONTRIBUTING:
              </p>
              <p>01. Pick an org matching your stack</p>
              <p>02. Read CONTRIBUTING.md &amp; claim an issue</p>
              <p>03. Open a clean PR &amp; iterate with reviewers</p>
            </div>
          </div>

          <div className="grid grid-cols-3 border-t-4 border-zinc-800 bg-black text-center font-mono text-[10px] text-zinc-300 uppercase">
            <div className="py-2.5 border-r-2 border-zinc-800">GSOC &amp; LFX</div>
            <div className="py-2.5 border-r-2 border-zinc-800 text-orange-400">OPEN SOURCE</div>
            <div className="py-2.5 text-emerald-400">FREE ACCESS</div>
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
