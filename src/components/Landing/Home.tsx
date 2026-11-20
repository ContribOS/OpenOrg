import Image from "next/image";

const Home = () => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 text-center">
      <Image
        src="/Background.png"
        alt="Background"
        fill
        priority
        className="object-cover pixel-image -z-20"
      />
    </div>
  )
}

export default Home
