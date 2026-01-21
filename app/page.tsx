import Image from "next/image";

export default function Home() {
  return (
    // Container Utama: Gradasi dari warna header (#d1cdc7) ke cream (#fff9f0)
    <div className="min-h-screen w-full bg-gradient-to-b from-[#d1cdc7] via-[#ebe7e1] to-[#fff9f0] text-[#4a3b3b] font-sans selection:bg-[#e68e8e] selection:text-white">

      {/* Main Content */}
      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-8 py-12 lg:grid-cols-2 lg:py-20">
        
        {/* Left Column: Text Content */}
        <div className="relative flex flex-col gap-8">
            {/* Decorative Sparkles (Ikon Bintang) */}
            <div className="absolute -top-16 left-1/2 text-[#dfaec1] text-5xl animate-pulse">✦</div>
            <div className="absolute top-10 right-20 text-[#d48c8c] text-2xl">✦</div>

          <h1 className="font-serif text-6xl md:text-7xl font-medium leading-[1.1] text-[#3d2b2b] tracking-tight">
            HI! I'm Kirana,<br /> 
            <span className="text-[#d98888]">from class fullstack</span>
          </h1>

          <p className="max-w-md text-base leading-relaxed text-[#4a3b3b]/80 border-l-2 border-[#d98888]/30 pl-6">
            I am a passionate fullstack developer with a knack for creating beautiful and functional web applications. Welcome to my personal website.
          </p>

          <div className="mt-4 flex items-center gap-6">
          </div>
        </div>

        {/* Right Column: Image Composition */}
        <div className="relative flex justify-center lg:justify-end">
            
          {/* Frame Melengkung (Pink Background) */}
          <div className="relative h-[480px] w-[360px] overflow-hidden rounded-[4rem] rounded-tr-[140px] bg-[#ffc2c7] shadow-2xl transition-transform duration-500 hover:rotate-2">
            <Image
              src="/kirana.jpg" 
              alt="Kirana Profile"
              fill
              className="object-cover object-center mix-blend-multiply opacity-95"
              priority
            />
          </div>

          {/* Sisi Kanan: Titik Warna Estetik */}
          <div className="absolute -right-16 top-1/2 flex -translate-y-1/2 flex-col gap-4">
            <div className="h-4 w-4 rounded-full bg-[#ebd1c3] shadow-inner"></div>
            <div className="h-4 w-4 rounded-full bg-[#d98888] shadow-inner"></div>
            <div className="h-4 w-4 rounded-full bg-[#3d2b2b] shadow-inner"></div>
          </div>

        </div>

      </main>
    </div>
  );
}