'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubePlaylist() {
  const handleComplete = async (settings: any) => {
    const {
      dispositivosIds = [],
      linkVideo,
      linkVideos,
      viewFullVideo = true,
      viewRange,
    } = settings || {};
    const videoLinks = linkVideos?.length
      ? linkVideos
      : linkVideo
        ? [linkVideo]
        : [];
    const primaryLink = videoLinks[0] || linkVideo;

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    if (!videoLinks.length) {
      alert('Debes proporcionar el link de la playlist');
      return;
    }

    try {
      const response = await api.ejecutarPlaylistYoutube(
        dispositivosIds,
        primaryLink,
        viewFullVideo,
        viewRange,
        {
          linkVideos: videoLinks,
        }
      );
      alert(`Playlist en marcha (tarea ${response.tarea_id}). Monitorea el avance en el panel de tareas.`);
    } catch (error: any) {
      console.error('Error al reproducir playlist en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de playlist.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Playlist</h1>
        <p className="text-gray-400">Reproduce listas completas con rotación de cuentas y comportamiento orgánico.</p>
      </div>

      <SetupPanel seccion="playlist" plataforma="youtube" onComplete={handleComplete} />
    </div>
  );
}
