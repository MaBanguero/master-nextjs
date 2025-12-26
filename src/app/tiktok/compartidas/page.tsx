'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokCompartidas() {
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
      const response = await api.ejecutarCompartidasTiktok(dispositivosIds, linkVideo);

      alert(`Compartidas en marcha (tarea ${response.tarea_id}). Sigue el progreso en el panel de tareas.`);
    } catch (error: any) {
      console.error('Error al ejecutar compartidas en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar compartidas.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - Compartidas</h1>
        <p className="text-gray-400">Configura el envío orgánico de compartidas/reposts en TikTok.</p>
      </div>

      <SetupPanel seccion="compartidas" plataforma="tiktok" onComplete={handleComplete} />
    </div>
  );
}
