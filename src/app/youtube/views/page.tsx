'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubeViews() {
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
      alert('Debes proporcionar el link del video');
      return;
    }

    try {
      const response = await api.ejecutarViewsYoutube(
        dispositivosIds,
        primaryLink,
        viewFullVideo,
        viewRange,
        {
          linkVideos: videoLinks,
        }
      );
      alert(`Views en marcha (tarea ${response.tarea_id}). Monitorea el avance en la sección de tareas.`);
    } catch (error: any) {
      console.error('Error al ejecutar views en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de views.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Views</h1>
        <p className="text-gray-400">Configura la reproducción orgánica para impulsar las views de tus videos.</p>
      </div>

      <SetupPanel seccion="views" plataforma="youtube" onComplete={handleComplete} />
    </div>
  );
}
