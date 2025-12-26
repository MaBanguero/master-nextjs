'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubeCompartidas() {
  const handleComplete = async (settings: any) => {
    const {
      dispositivosIds = [],
      linkVideo,
      linkVideos,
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
      const response = await api.ejecutarCompartidasYoutube(
        dispositivosIds,
        primaryLink,
        1,
        15,
        5,
        {
          linkVideos: videoLinks,
        }
      );

      alert(`Compartidas en marcha (tarea ${response.tarea_id}). Puedes monitorear el avance en el panel de tareas.`);
    } catch (error: any) {
      console.error('Error al ejecutar compartidas en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de compartidas.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Compartidas</h1>
        <p className="text-gray-400">Configura y distribuye compartidas en todos tus dispositivos.</p>
      </div>

      <SetupPanel
        seccion="compartidas"
        plataforma="youtube"
        onComplete={handleComplete}
      />
    </div>
  );
}
