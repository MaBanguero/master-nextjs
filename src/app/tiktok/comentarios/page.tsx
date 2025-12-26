'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokComentarios() {
  const handleComplete = async (settings: any) => {
    const {
      dispositivosIds = [],
      linkVideo,
      contexto,
      comentariosPorDispositivo,
      comentariosPersonalizados = [],
    } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    if (!linkVideo || !contexto) {
      alert('Debes proporcionar link y contexto para generar comentarios.');
      return;
    }

    try {
      const response = await api.ejecutarComentariosTiktok(
        dispositivosIds,
        linkVideo,
        contexto,
        comentariosPorDispositivo,
        comentariosPersonalizados,
      );

      alert(`Comentarios en marcha (tarea ${response.tarea_id}). Puedes monitorear el avance en la sección de tareas.`);
    } catch (error: any) {
      console.error('Error al ejecutar comentarios en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar comentarios.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - Comentarios</h1>
        <p className="text-gray-400">Genera comentarios con IA y distribúyelos entre tus dispositivos TikTok.</p>
      </div>

      <SetupPanel seccion="comentarios" plataforma="tiktok" onComplete={handleComplete} />
    </div>
  );
}
