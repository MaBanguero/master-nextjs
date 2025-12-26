'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokCalentamiento() {
  const handleComplete = async (settings: any) => {
    const { dispositivosIds = [] } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    try {
      const response = await api.ejecutarCalentamientoTiktok(dispositivosIds);
      alert(`Calentamiento iniciado (tarea ${response.tarea_id}). Revisa el panel de tareas para más detalles.`);
    } catch (error: any) {
      console.error('Error al ejecutar calentamiento en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar el calentamiento.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - Calentamiento</h1>
        <p className="text-gray-400">Ejecuta sesiones de navegación orgánica para preparar tus cuentas.</p>
      </div>

      <SetupPanel seccion="calentamiento" plataforma="tiktok" onComplete={handleComplete} />
    </div>
  );
}
