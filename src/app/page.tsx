'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const navegarA = (seccion: string) => {
    router.push(`/${seccion}`);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 p-4 md:p-8 border-b border-gray-800">
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
          YouTube & TikTok Master Control
        </h1>
        <p className="text-red-100 text-sm md:text-lg">
          Panel de Control para Automatización
        </p>
      </div>

      {/* Navigation Grid */}
      <div className="container mx-auto px-4 md:px-8 py-6 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">

          {/* YouTube */}
          <div
            onClick={() => navegarA('youtube/calentamiento')}
            className="bg-[#1a1a1a] border border-gray-800 hover:border-red-600 p-6 md:p-8 cursor-pointer transition-all duration-200 hover:bg-[#1e1e1e] group"
          >
            <div className="flex items-center justify-center mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16 text-red-600 group-hover:text-red-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3 text-center">YouTube</h3>
            <p className="text-sm md:text-base text-gray-400 text-center">
              Automatización para YouTube
            </p>
          </div>

          {/* TikTok */}
          <div
            onClick={() => navegarA('tiktok/calentamiento')}
            className="bg-[#1a1a1a] border border-gray-800 hover:border-pink-600 p-6 md:p-8 cursor-pointer transition-all duration-200 hover:bg-[#1e1e1e] group"
          >
            <div className="flex items-center justify-center mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16 text-pink-600 group-hover:text-pink-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3 text-center">TikTok</h3>
            <p className="text-sm md:text-base text-gray-400 text-center">
              Automatización para TikTok
            </p>
          </div>

        </div>
      </div>

      {/* Footer Info */}
      <div className="container mx-auto px-4 md:px-8 pb-6 md:pb-12">
        <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
          <h4 className="text-lg md:text-xl font-bold text-white mb-3">Instrucciones</h4>
          <ul className="text-sm md:text-base text-gray-400 space-y-2">
            <li>• Selecciona una plataforma para comenzar</li>
            <li>• Conecta tus dispositivos Android antes de usar</li>
            <li>• Cada sección permite configurar parámetros específicos</li>
            <li>• Monitorea el progreso en tiempo real</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
