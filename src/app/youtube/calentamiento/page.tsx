'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubeCalentamiento() {
  const handleComplete = async (settings: any) => {
    const { dispositivosIds = [] } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    try {
      const response = await api.ejecutarCalentamientoYoutube(dispositivosIds);
      alert(`Calentamiento en marcha (tarea ${response.tarea_id}). Puedes monitorear el avance en el panel de tareas.`);
    } catch (error: any) {
      console.error('Error al ejecutar calentamiento en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso de calentamiento.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Calentamiento</h1>
        <p className="text-gray-400">Configuración de calentamiento para cuentas de YouTube</p>
      </div>

      <SetupPanel seccion="calentamiento" plataforma="youtube" onComplete={handleComplete} />
    </div>
  );
}
