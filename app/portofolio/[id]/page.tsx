import Link from 'next/link';
import Image from 'next/image';
import { arrayPorto } from '../../data/portofolio';

type Params = {
  id: string;
}

export default async function ProjectDetail({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const porto = arrayPorto.find(p => p.id === parseInt(id));

  if (!porto) return (
    <div className="min-h-screen flex items-center justify-center bg-[#fff9f0] text-[#3d2b2b]">
      Project not found
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fff9f0] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        
        {/* Tombol Back ala Pill Button (Foto 1) */}
        <Link href="/portofolio" className="inline-flex items-center px-6 py-2 mb-8 bg-white/80 backdrop-blur-sm rounded-full text-[10px] font-bold tracking-widest text-[#3d2b2b] shadow-sm hover:bg-[#ffc2c7]/30 transition-all border border-[#d98888]/10">
          ← BACK TO PORTFOLIO
        </Link>

        {/* Bingkai Utama Membulat (Mirip Foto 1) */}
        <div className="relative overflow-hidden bg-white rounded-[3.5rem] border-[12px] border-[#ffeff0] shadow-2xl shadow-[#d98888]/5">
          
          {/* Layout Formasi 2 Kolom (Mirip Foto 2) */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Kolom Kiri: Gambar Utama (Formasi Foto 2) */}
            <div className="lg:col-span-5 bg-[#ffeff0]/30 p-8 lg:p-12 flex flex-col items-center border-r border-[#d98888]/5">
              
              {/* Dekorasi Bintang (Foto 1) */}
              <div className="w-full flex justify-start text-[#dfaec1] text-4xl mb-6">✦</div>
              
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] shadow-2xl transition-transform hover:scale-[1.01] duration-500">
                <Image
                  alt={porto.name}
                  src={porto.image}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              {/* Status/Category Tag */}
              <div className="mt-8 flex flex-col items-center gap-2">
                <span className="px-5 py-1.5 rounded-full bg-[#d98888] text-[10px] font-bold text-white uppercase tracking-[0.2em]">
                  {porto.category}
                </span>
              </div>
            </div>

            {/* Kolom Kanan: Informasi & Deskripsi (Formasi Foto 2) */}
            <div className="lg:col-span-7 p-10 lg:p-20 flex flex-col justify-center">
              
              {/* Header Info */}
              <div className="mb-6">
                <span className="text-[11px] tracking-[0.4em] font-bold text-[#d98888]/60 uppercase">
                  Project Insight
                </span>
                <h1 className="mt-4 font-serif text-5xl lg:text-6xl text-[#3d2b2b] leading-[1.1]">
                  {porto.name}
                </h1>
              </div>

              {/* Garis Pembatas Estetik */}
              <div className="w-20 h-1 bg-[#d98888] mb-10 rounded-full"></div>

              {/* Deskripsi */}
              <div className="prose prose-stone max-w-none">
                <p className="text-lg leading-relaxed text-[#4a3b3b]/80 font-medium">
                  {porto.description}
                </p>
                
                {/* Filler Text Tambahan agar formasi mirip Foto 2 */}
                <p className="mt-6 text-sm leading-loose text-[#4a3b3b]/60">
                  This project was developed with a focus on creating an intuitive user experience and 
                  maintaining the aesthetic consistency of the brand. Every element has been carefully 
                  curated to reflect a modern yet soft feminine approach.
                </p>
              </div>

              {/* Efek Selotip Dekoratif (Foto 1) */}
              <div className="mt-16 relative">
                 <div className="absolute -left-4 bottom-0 w-32 h-10 bg-white/40 backdrop-blur-md -rotate-3 border border-white/50 shadow-sm flex items-center justify-center">
                    <span className="text-[9px] font-bold text-[#d98888]/50 uppercase tracking-tighter">Verified Project</span>
                 </div>
              </div>

            </div>
          </div>
        </div>

        {/* Footer Kecil Luar Frame */}
        <p className="mt-8 text-center text-[10px] font-bold text-[#d98888]/40 tracking-widest uppercase">
          Kirana Fullstack Project © 2024
        </p>
      </div>
    </div>
  );
}