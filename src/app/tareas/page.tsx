'use client';

import { useEffect, useState, useCallback } from 'react';
import { api } from '@/lib/api';
import { TareaActiva } from '@/types';

const estadoLabels: Record<TareaActiva['estado'], string> = {
  iniciando: 'Iniciando',
  ejecutando: 'Ejecutando',
  deteniendo: 'Deteniendo',
  completada: 'Completada',
  fallida: 'Fallida',
};

const estadoColors: Record<TareaActiva['estado'], string> = {
  iniciando: 'bg-yellow-500/20 text-yellow-200',
  ejecutando: 'bg-green-500/20 text-green-200',
  deteniendo: 'bg-orange-500/20 text-orange-200',
  completada: 'bg-blue-500/20 text-blue-200',
  fallida: 'bg-red-500/20 text-red-200',
};

export default function TareasPage() {
  const [tareas, setTareas] = useState<TareaActiva[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deteniendo, setDeteniendo] = useState<string | null>(null);

  const fetchTareas = useCallback(async () => {
    try {
      setError(null);
      const data = await api.getTareasActivas();
      setTareas(data);
    } catch (err: any) {
      setError(err?.message || 'No se pudieron obtener las tareas.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTareas();
  }, [fetchTareas]);

  const handleDetener = async (tareaId: string) => {
    if (deteniendo === tareaId) return;
    const confirmar = window.confirm('¿Detener esta tarea?');
    if (!confirmar) return;
    try {
      setDeteniendo(tareaId);
      const response = await api.detenerTarea(tareaId);
      alert(response.message || 'Señal de detención enviada.');
    } catch (err: any) {
      console.error('Error deteniendo tarea:', err);
      alert(err?.message || 'No se pudo detener la tarea.');
    } finally {
      setDeteniendo(null);
      fetchTareas();
    }
  };

  const renderConfig = (tarea: TareaActiva) => {
    const plataforma = tarea.config?.plataforma || 'N/D';
    const link =
      tarea.config?.link_video ||
      tarea.config?.link_playlist ||
      tarea.config?.link_perfil ||
      tarea.config?.link_live ||
      '';
    return (
      <div className="space-y-1 text-sm">
        <p className="text-gray-300">
          Plataforma: <span className="text-white capitalize">{plataforma}</span>
        </p>
        {link && (
          <p className="truncate text-blue-300">
            <a href={link} target="_blank" rel="noreferrer" className="hover:underline">
              {link}
            </a>
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Panel de Tareas</h1>
        <p className="text-gray-400">
          Monitorea y detén procesos en ejecución para YouTube y TikTok.
        </p>
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-700 text-red-200 p-4">
          {error}
        </div>
      )}

      <div className="bg-[#1a1a1a] border border-gray-800 shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-800">
            <thead className="bg-[#232323] text-gray-300 text-sm uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 text-left">Tarea</th>
                <th className="px-4 py-3 text-left">Configuración</th>
                <th className="px-4 py-3 text-left">Dispositivos</th>
                <th className="px-4 py-3 text-left">Métricas</th>
                <th className="px-4 py-3 text-left">Estado</th>
                <th className="px-4 py-3 text-left">Inicio</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800 text-sm text-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-gray-400">
                    Cargando tareas...
                  </td>
                </tr>
              ) : tareas.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-gray-400">
                    No hay tareas activas en este momento.
                  </td>
                </tr>
              ) : (
                tareas.map((tarea) => {
                  const estado = tarea.estado;
                  const puedeDetenerse =
                    estado === 'iniciando' || estado === 'ejecutando';
                  const fechaInicio = new Date(tarea.fecha_inicio).toLocaleString();
                  return (
                    <tr key={tarea.id} className="hover:bg-[#242424] transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-semibold capitalize">{tarea.tipo}</p>
                        <p className="text-xs text-gray-400">ID: {tarea.id.slice(0, 8)}...</p>
                      </td>
                      <td className="px-4 py-3">{renderConfig(tarea)}</td>
                      <td className="px-4 py-3">
                        <p className="font-semibold">{tarea.dispositivos_ids.length}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p>Éxitos: {tarea.metricas.exitosos}</p>
                        {tarea.metricas.total_esperado > 0 && (
                          <p className="text-xs text-gray-400">
                            Esperado: {tarea.metricas.total_esperado}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${estadoColors[estado]}`}
                        >
                          {estadoLabels[estado]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-300">{fechaInicio}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          disabled={!puedeDetenerse || deteniendo === tarea.id}
                          onClick={() => handleDetener(tarea.id)}
                          className={`px-4 py-2 text-sm font-semibold rounded ${
                            puedeDetenerse
                              ? 'bg-red-600 hover:bg-red-700 text-white'
                              : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                          } ${deteniendo === tarea.id ? 'opacity-70 cursor-wait' : ''}`}
                        >
                          {deteniendo === tarea.id ? 'Deteniendo...' : 'Detener'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
