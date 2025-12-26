'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokLikes() {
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
      const response = await api.iniciarLikesTiktok(dispositivosIds, linkVideo);

      alert(`Likes en marcha (tarea ${response.tarea_id}). Puedes revisar el estado en el panel de tareas.`);
    } catch (error: any) {
      console.error('Error al iniciar likes en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de likes.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - Likes</h1>
        <p className="text-gray-400">Configuración de automatización de likes para TikTok</p>
      </div>

      <SetupPanel
        seccion="likes"
        plataforma="tiktok"
        onComplete={handleComplete}
      />
    </div>
  );
}
