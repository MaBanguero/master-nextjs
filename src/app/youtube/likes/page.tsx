'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubeLikes() {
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
      const response = await api.iniciarLikesYoutube(
        dispositivosIds,
        'positivo',
        primaryLink,
        {
          cantidadLikes: 1,
          linkVideos: videoLinks,
        },
      );

      alert(`Likes en marcha (tarea ${response.tarea_id}). Puedes monitorear el avance en el panel de tareas.`);
    } catch (error: any) {
      console.error('Error al iniciar likes en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de likes.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Likes</h1>
        <p className="text-gray-400">Configuración de automatización de likes para YouTube</p>
      </div>

      <SetupPanel
        seccion="likes"
        plataforma="youtube"
        onComplete={handleComplete}
      />
    </div>
  );
}
