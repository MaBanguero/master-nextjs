'use client';
import "./globals.css";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { DispositivosProvider } from "@/contexts/DispositivosContext";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();

  const isYouTubePage = pathname?.startsWith('/youtube');
  const isTikTokPage = pathname?.startsWith('/tiktok');
  const isTareasPage = pathname?.startsWith('/tareas');
  const isHomePage = pathname === '/';
  const showSidebar = isYouTubePage || isTikTokPage;

  const navegarA = (ruta: string) => {
    router.push(ruta);
  };

  useEffect(() => {
    // Aquí puedes agregar lógica que dependa del cambio de ruta
  }, []);

  return (
    <html lang="es">
      <body className="antialiased">
        <DispositivosProvider>
        {!isHomePage && (
          <div className="min-h-screen bg-black text-white flex flex-col">
            {/* Header */}
            <div className="bg-[#1a1a1a] p-4 md:p-8 border-b border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="container mx-auto">
                <h1
                  onClick={() => navegarA('/')}
                  className="text-2xl md:text-4xl font-bold text-white mb-2 cursor-pointer hover:text-gray-200 transition-colors"
                >
                  YouTube & TikTok Master Control
                </h1>
                <p className="text-red-100 text-sm md:text-lg">
                  Panel de Control para Automatización de YouTube y TikTok
                </p>
              </div>
              {/* Navigation Tabs */}

              <div className="flex gap-2 bg-[#232323] text-white overflow-x-auto pb-2 md:pb-0">
                <button
                  onClick={() => navegarA('/youtube/calentamiento')}
                  className={`px-6 py-4 font-semibold transition-all whitespace-nowrap ${isYouTubePage
                      ? 'bg-red-600 text-white border-b-4 border-red-400'
                      : 'hover:text-white hover:bg-[#252525]'
                    }`}
                >
                  YouTube
                </button>
                <button
                  onClick={() => navegarA('/tiktok/calentamiento')}
                  className={`px-6 py-4 font-semibold transition-all whitespace-nowrap ${isTikTokPage
                      ? 'bg-pink-600 text-white border-b-4 border-pink-400'
                      : 'hover:text-white hover:bg-[#252525]'
                    }`}
                >
                  TikTok
                </button>
                <button
                  onClick={() => navegarA('/tareas')}
                  className={`px-6 py-4 font-semibold transition-all whitespace-nowrap ${isTareasPage
                      ? 'bg-blue-600 text-white border-b-4 border-blue-400'
                      : 'hover:text-white hover:bg-[#252525]'
                    }`}
                >
                  Tareas
                </button>
              </div>
            </div>

            {/* Sidebar and Content */}
            <div className="flex flex-col md:flex-row flex-1">
              {/* Sidebar Navigation */}
              {showSidebar && (
                <div className="w-full md:w-64 bg-[#1a1a1a] border-b md:border-b-0 md:border-r border-gray-800 md:min-h-screen">
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-4 hidden md:block">
                      {isYouTubePage ? 'YouTube' : 'TikTok'}
                    </h3>
                    <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
                      {isYouTubePage && (
                        <>
                          <button
                            onClick={() => navegarA('/youtube/calentamiento')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/calentamiento'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Calentamiento
                          </button>
                          <button
                            onClick={() => navegarA('/youtube/views')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/views'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Views
                          </button>
                          <button
                            onClick={() => navegarA('/youtube/playlist')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/playlist'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Playlist
                          </button>
                          <button
                            onClick={() => navegarA('/youtube/likes')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/likes'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Likes
                          </button>
                          <button
                            onClick={() => navegarA('/youtube/compartidas')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/compartidas'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Compartidas
                          </button>
                          <button
                            onClick={() => navegarA('/youtube/suscripciones')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/suscripciones'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Suscripciones
                          </button>
                          <button
                            onClick={() => navegarA('/youtube/comentarios')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/comentarios'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Comentarios
                          </button>
                          <button
                            onClick={() => navegarA('/youtube/max-perfil')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/youtube/max-perfil'
                                ? 'bg-red-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Max Perfil
                          </button>
                        </>
                      )}
                      {isTikTokPage && (
                        <>
                          <button
                            onClick={() => navegarA('/tiktok/calentamiento')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/calentamiento'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Calentamiento
                          </button>
                          <button
                            onClick={() => navegarA('/tiktok/views')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/views'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Views
                          </button>
                          <button
                            onClick={() => navegarA('/tiktok/likes')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/likes'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Likes
                          </button>
                          <button
                            onClick={() => navegarA('/tiktok/comentarios')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/comentarios'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Comentarios
                          </button>
                          <button
                            onClick={() => navegarA('/tiktok/compartidas')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/compartidas'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Compartidas
                          </button>
                          <button
                            onClick={() => navegarA('/tiktok/suscripciones')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/suscripciones'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Follows
                          </button>
                          <button
                            onClick={() => navegarA('/tiktok/max-perfil')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/max-perfil'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            Max Perfil
                          </button>
                          <button
                            onClick={() => navegarA('/tiktok/live')}
                            className={`flex-shrink-0 md:w-full text-left px-4 py-3 rounded transition-all whitespace-nowrap ${pathname === '/tiktok/live'
                                ? 'bg-pink-600 text-white'
                                : 'text-gray-400 hover:bg-[#252525] hover:text-white'
                              }`}
                          >
                            LIVE
                          </button>
                        </>
                      )}
                    </nav>
                  </div>
                </div>
              )}

              {/* Main Content */}
              <div className="flex-1 w-full overflow-x-hidden">
                {children}
              </div>
            </div>
          </div>
        )}
        {isHomePage && children}
        </DispositivosProvider>
      </body>
    </html>
  );
}
