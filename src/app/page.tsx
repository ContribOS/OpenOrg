import Navbar from "@/components/ui/Navbar";
import Home from "@/components/Landing/Home";

export default function Page() {
  return (
    <div className="relative h-dvh w-full overflow-hidden flex flex-col justify-between select-none">
      <div className="absolute inset-0 pixel-grid pointer-events-none -z-10 opacity-30" />
      <div className="absolute inset-0 bg-black/25 pointer-events-none -z-10" />
      
      <Navbar />

      <main className="flex-1 w-full flex flex-col min-h-0 overflow-hidden">
        <Home />
      </main>

      <footer className="text-center text-xs font-mono text-white/75 py-1.5 shrink-0">
        OpenOrg • All Open Source Organizations Here • ContribOS
      </footer>
    </div>
  );
}
