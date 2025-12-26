'use client';

import SetupPanel from '@/components/SetupPanel';
import { api } from '@/lib/api';

export default function TikTokMaxPerfil() {
  const handleComplete = async (settings: any) => {
    const { dispositivosIds = [], linkPerfil } = settings || {};

    if (!dispositivosIds.length) {
      alert('Debes seleccionar al menos un dispositivo');
      return;
    }

    if (!linkPerfil) {
      alert('Debes proporcionar el link del perfil');
      return;
    }

    try {
      const response = await api.ejecutarMaxPerfilTiktok(dispositivosIds, linkPerfil);
      alert(`Max perfil en marcha (tarea ${response.tarea_id}). Monitorea el estado desde panel de tareas.`);
    } catch (error: any) {
      console.error('Error al maximizar perfil en TikTok:', error);
      alert(error?.message || 'No se pudo iniciar el proceso.');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">TikTok - Max Perfil Views</h1>
        <p className="text-gray-400">Reproduce los Shorts de un perfil y aplica interacciones humanas.</p>
      </div>

      <SetupPanel seccion="maxPerfil" plataforma="tiktok" onComplete={handleComplete} />
    </div>
  );
}
