'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokLive() {
  const handleComplete = async (settings: any) => {
    const { dispositivosIds = [], linkLive } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    if (!linkLive) {
      alert('Debes proporcionar el link del LIVE');
      return;
    }

    try {
      const response = await api.ejecutarLiveTiktok(dispositivosIds, linkLive);
      alert(`LIVE en marcha (tarea ${response.tarea_id}). Revisa el panel de tareas para más detalles.`);
    } catch (error: any) {
      console.error('Error al ejecutar LIVE en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar el LIVE.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - LIVE</h1>
        <p className="text-gray-400">Configura interacciones orgánicas dentro de transmisiones en vivo.</p>
      </div>

      <SetupPanel seccion="live" plataforma="tiktok" onComplete={handleComplete} />
    </div>
  );
}
