'use client';
import Image from "next/image";
import Link from "next/link";

type Porto = {
    id: number;
    name: string;
    image: string;
    description: string;
    category: string;
};

type Props = {
    portofolios: Porto[];
    activeCategory: string | null;
};

export default function ShowPortofolio({
    portofolios,
    activeCategory,
}: Props) {
    return (
        <main className="min-h-screen bg-[#f0dff2] py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#3d2b2b] mb-4">
                        Kirana's Portofolio
                    </h2>
                    <p className="text-[#4a3b3b]/70 max-w-lg mx-auto text-sm">
                        Explore my personal journey through my hobbies and professional projects.
                    </p>

                    {/* Category Filter - Styled like the navigation in the example */}
                    <div className="mt-8 flex justify-center flex-wrap gap-4 sm:gap-8">
                        <Link 
                            href="/portofolio" 
                            className={`text-sm tracking-wide transition-all duration-300 ${!activeCategory ? 'text-[#d98888] font-bold border-b-2 border-[#d98888]' : 'text-[#4a3b3b]/60 hover:text-[#d98888]'}`}
                        >
                            ALL WORK
                        </Link>
                        <Link 
                            href="/portofolio?category=my hoby" 
                            className={`text-sm tracking-wide transition-all duration-300 ${activeCategory === 'my hoby' ? 'text-[#d98888] font-bold border-b-2 border-[#d98888]' : 'text-[#4a3b3b]/60 hover:text-[#d98888]'}`}
                        >
                            MY HOBBY
                        </Link>
                        <Link 
                            href="/portofolio?category=my project" 
                            className={`text-sm tracking-wide transition-all duration-300 ${activeCategory === 'my project' ? 'text-[#d98888] font-bold border-b-2 border-[#d98888]' : 'text-[#4a3b3b]/60 hover:text-[#d98888]'}`}
                        >
                            MY PROJECT
                        </Link>
                    </div>
                </div>

                {/* Grid Portfolio */}
                <div className="grid grid-cols-1 gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                    {portofolios.map((porto) => (
                        <div key={porto.id} className="group flex flex-col items-center">
                            <Link href={`/portofolio/${porto.id}`} className="w-full">
                                {/* Card Image with rounded corners inspired by the pink design */}
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2.5rem] rounded-tr-[5rem] bg-[#ffc2c7]/30 transition-transform duration-500 group-hover:scale-[1.02] group-hover:shadow-xl">
                                    <Image
                                        alt={porto.name}
                                        src={porto.image}
                                        fill
                                        unoptimized
                                        className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                                    />
                                    
                                    {/* Decorative Sparkle overlay on hover */}
                                    <div className="absolute top-4 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-[#d98888] text-2xl">
                                        ✦
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="mt-6 text-center px-2">
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#d98888] font-bold">
                                        {porto.category}
                                    </span>
                                    <h3 className="mt-2 font-serif text-xl text-[#3d2b2b] group-hover:text-[#d98888] transition-colors">
                                        {porto.name}
                                    </h3>
                                    <p className="mt-2 text-xs leading-relaxed text-[#4a3b3b]/60 line-clamp-2">
                                        {porto.description}
                                    </p>
                                    
                                    {/* "Learn More" inspired link style */}
                                    <div className="mt-4 inline-flex items-center text-[11px] font-bold text-[#3d2b2b] border-b border-[#3d2b2b]/20 pb-1 group-hover:border-[#d98888] transition-colors">
                                        VIEW DETAILS
                                        <span className="ml-2">→</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}