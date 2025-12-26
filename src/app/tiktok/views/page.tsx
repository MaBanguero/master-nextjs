'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokViews() {
  const handleComplete = async (settings: any) => {
    const {
      dispositivosIds = [],
      linkVideo,
    } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    if (!linkVideo) {
      alert('Debes proporcionar el link del video');
      return;
    }

    try {
      const response = await api.ejecutarViewsTiktok(dispositivosIds, linkVideo);
      alert(`Views en marcha (tarea ${response.tarea_id}). Monitorea el estado en la sección de tareas.`);
    } catch (error: any) {
      console.error('Error al ejecutar views en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de views.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - Views</h1>
        <p className="text-gray-400">Configura la reproducción de videos para aumentar views de forma orgánica.</p>
      </div>

      <SetupPanel seccion="views" plataforma="tiktok" onComplete={handleComplete} />
    </div>
  );
}
