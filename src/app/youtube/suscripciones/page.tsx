'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubeSuscripciones() {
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
      alert('Debes proporcionar el canal/perfil objetivo');
      return;
    }

    try {
      const response = await api.ejecutarSuscripcionesYoutube(
        dispositivosIds,
        perfilObjetivo,
        1,
      );

      alert(`Suscripciones en marcha (tarea ${response.tarea_id}). Puedes monitorear el avance en el panel de tareas.`);
    } catch (error: any) {
      console.error('Error al ejecutar suscripciones en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de suscripciones.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Suscripciones</h1>
        <p className="text-gray-400">Gestiona follows/suscripciones hacia canales específicos.</p>
      </div>

      <SetupPanel
        seccion="suscripciones"
        plataforma="youtube"
        onComplete={handleComplete}
      />
    </div>
  );
}
