'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function YouTubeMaxPerfil() {
  const handleComplete = async (settings: any) => {
    const { dispositivosIds = [], linkPerfil } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    if (!linkPerfil) {
      alert('Debes proporcionar el link del canal');
      return;
    }

    try {
      const response = await api.ejecutarMaxPerfilYoutube(dispositivosIds, linkPerfil);
      alert(`Max Perfil en marcha (tarea ${response.tarea_id}). Revisa el tablero de tareas para monitorear.`);
    } catch (error: any) {
      console.error('Error al maximizar perfil en YouTube:', error);
      alert(error?.message || 'No se pudo iniciar el proceso.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">YouTube - Max Perfil</h1>
        <p className="text-gray-400">Reproduce Shorts del canal, ejecuta interacciones humanas y rota cuentas automáticamente.</p>
      </div>

      <SetupPanel seccion="maxPerfil" plataforma="youtube" onComplete={handleComplete} />
    </div>
  );
}
