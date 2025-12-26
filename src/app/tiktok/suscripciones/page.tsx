'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokSuscripciones() {
  const handleComplete = async (settings: any) => {
    const {
      dispositivosIds = [],
      perfilObjetivo,
    } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    if (!perfilObjetivo) {
      alert('Debes proporcionar el perfil objetivo');
      return;
    }

    try {
      const response = await api.ejecutarSuscripcionesTiktok(dispositivosIds, perfilObjetivo);

      alert(`Follows en marcha (tarea ${response.tarea_id}). Revisa el panel de tareas para más detalles.`);
    } catch (error: any) {
      console.error('Error al ejecutar follows en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de suscripciones.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - Follows</h1>
        <p className="text-gray-400">Sigue perfiles específicos de forma distribuida entre tus dispositivos.</p>
      </div>

      <SetupPanel seccion="suscripciones" plataforma="tiktok" onComplete={handleComplete} />
    </div>
  );
}
