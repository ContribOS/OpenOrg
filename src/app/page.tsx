import Navbar from "@/components/ui/Navbar";
import Home from "@/components/Landing/Home";
import ShowCase from "@/components/Landing/ShowCase";

export default function Page() {
  return (
    <div className="relative min-h-dvh w-full flex flex-col justify-between select-none">
      <div className="fixed inset-0 pixel-grid pointer-events-none -z-10 opacity-30" />
      <div className="fixed inset-0 bg-black/25 pointer-events-none -z-10" />
      
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        <Home />
        <ShowCase />
      </main>
    </div>
  );
}
