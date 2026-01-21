'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-[100] bg-[#ffeff0]/90 py-5 backdrop-blur-lg border-b border-[#d98888]/10">
      {/* Menggunakan justify-between untuk memisahkan Logo (kiri) dan Nav (kanan) */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 relative">
        
        {/* Logo Section - Tetap di sisi Kiri */}
        <Link href="/" className="group flex items-center gap-2 z-[110]">
          <span className="text-2xl text-[#dfaec1] group-hover:rotate-12 transition-transform">✦</span>
          <span className="font-serif text-2xl font-bold text-[#3d2b2b]">kirana</span>
        </Link>

        {/* Desktop Nav - Sekarang merapat ke sisi Kanan */}
        <div className="hidden md:flex items-center gap-4 bg-white/40 px-2 py-1.5 rounded-full border border-white/40 shadow-sm">
           <Link 
             href="/" 
             className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all ${
               pathname === '/' ? 'bg-[#d98888] text-white shadow-sm' : 'text-[#4a3b3b]/70 hover:text-[#d98888]'
             }`}
           >
             Home
           </Link>
           <Link 
             href="/portofolio" 
             className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all ${
               pathname === '/portofolio' ? 'bg-[#d98888] text-white shadow-sm' : 'text-[#4a3b3b]/70 hover:text-[#d98888]'
             }`}
           >
             Portofolio
           </Link>
           <Link 
             href="/blog" 
             className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all ${
               pathname === '/blog' ? 'bg-[#d98888] text-white shadow-sm' : 'text-[#4a3b3b]/70 hover:text-[#d98888]'
             }`}
           >
             Blog
           </Link>
        </div>

        {/* Mobile Controls - Hanya muncul di layar kecil */}
        <div className="flex md:hidden items-center gap-4 z-[110]">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col justify-center items-center w-11 h-11 gap-1.5 focus:outline-none bg-white rounded-2xl shadow-md border border-[#d98888]/20 active:scale-90 transition-transform"
          >
            <span className={`h-0.5 w-6 bg-[#d98888] rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-0.5 w-6 bg-[#d98888] rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-[#d98888] rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 z-[105] bg-[#3d2b2b]/20 backdrop-blur-sm transition-all duration-500 md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}>
          <div className={`absolute right-6 top-24 left-6 bg-[#fffbfb] rounded-[3rem] p-10 shadow-2xl border border-white/60 transition-all duration-500 ${
            isOpen ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'
          }`}>
            <div className="flex flex-col items-center gap-8">
              <div className="flex flex-col items-center gap-2 mb-4">
                <span className="text-[#dfaec1] text-2xl animate-spin-slow">✦</span>
                <p className="text-[10px] tracking-[0.3em] font-bold text-[#d98888]/60 uppercase">Menu Navigation</p>
              </div>
              
              <nav className="flex flex-col items-center gap-4 w-full">
                {['Home', 'Portofolio', 'Blog'].map((item, index) => (
                  <Link
                    key={item}
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className={`group w-full text-center py-4 rounded-3xl transition-all duration-300 ${
                      pathname === (item === 'Home' ? '/' : `/${item.toLowerCase()}`) 
                      ? 'bg-[#ffeff0] text-[#d98888]' 
                      : 'text-[#3d2b2b] hover:bg-[#ffeff0]/50'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span className="font-serif text-3xl block group-active:scale-95 transition-transform">
                      {item}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="mt-6 pt-8 border-t border-[#d98888]/10 w-full flex flex-col items-center gap-4">
                <div className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#dfaec1]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#d98888]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#3d2b2b]/20"></div>
                </div>
                <span className="text-[9px] tracking-[0.5em] font-bold text-[#3d2b2b]/40 uppercase">Kirana Studio © 2026</span>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 -z-10" onClick={() => setIsOpen(false)}></div>
        </div>
      </nav>
    </header>
  );
};

export default Header;