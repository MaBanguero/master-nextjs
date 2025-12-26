'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubeComentarios() {
  const handleComplete = async (settings: any) => {
    const {
      dispositivosIds = [],
      linkVideo,
      linkVideos,
      contexto,
      comentariosPorDispositivo,
      comentariosPersonalizados = [],
    } = settings;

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

    try {
      const response = await api.ejecutarComentariosYoutube(
        dispositivosIds,
        primaryLink,
        contexto,
        comentariosPorDispositivo,
        comentariosPersonalizados,
        undefined,
        {
          linkVideos: videoLinks,
        }
      );

      alert(`Comentarios en marcha (tarea ${response.tarea_id}). TODO: redirigir a /tareas/${response.tarea_id}`);
    } catch (error: any) {
      console.error('Error al ejecutar comentarios en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de comentarios');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Comentarios</h1>
        <p className="text-gray-400">Genera comentarios con IA y distribuye entre tus dispositivos.</p>
      </div>

      <SetupPanel seccion="comentarios" plataforma="youtube" onComplete={handleComplete} />
    </div>
  );
}
