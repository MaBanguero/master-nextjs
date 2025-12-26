'use client';

import { useState, useEffect } from 'react';
import DispositivoCard from '@/components/DispositivoCard';
import { Dispositivo } from '@/types';
import { api } from '@/lib/api';

interface SeleccionDispositivosProps {
  onNext: (selectedIds: string[]) => void;
}

export default function SeleccionDispositivos({ onNext }: SeleccionDispositivosProps) {
  const [dispositivos, setDispositivos] = useState<Dispositivo[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    cargarDispositivos();
  }, []);

  const cargarDispositivos = async () => {
    try {
      setRefreshing(true);
      const data = await api.getDispositivos();
      setDispositivos(data);
    } catch (error) {
      console.error('Error al cargar dispositivos:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const toggleDispositivo = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const seleccionarTodos = () => {
    if (selectedIds.size === dispositivos.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(dispositivos.map((d) => d.id)));
    }
  };

  const handleNext = () => {
    if (selectedIds.size > 0) {
      onNext(Array.from(selectedIds));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-700 border-t-[#1877f2]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Seleccionar Dispositivos</h2>
          <p className="text-sm md:text-base text-gray-400">Elige los dispositivos que deseas usar</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={cargarDispositivos}
            disabled={refreshing}
            className="px-4 md:px-6 py-3 md:py-4 bg-[#1a1a1a] border border-gray-700 hover:border-[#1877f2] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base"
          >
            <svg 
              className={`w-4 h-4 md:w-5 md:h-5 ${refreshing ? 'animate-spin' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>{refreshing ? 'Actualizando...' : 'Actualizar Lista'}</span>
          </button>
          <button
            onClick={handleNext}
            disabled={selectedIds.size === 0}
            className="px-6 md:px-8 py-3 md:py-4 bg-[#1877f2] hover:bg-[#2e89ff] disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base"
          >
            <span>Siguiente</span>
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stats & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        <button
          onClick={seleccionarTodos}
          className="px-4 md:px-8 py-3 md:py-4 bg-[#1a1a1a] border border-gray-700 hover:border-[#1877f2] text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <span className="whitespace-nowrap">{selectedIds.size === dispositivos.length ? 'Deseleccionar Todos' : 'Seleccionar Todos'}</span>
        </button>

        <div className="flex items-center gap-4 md:gap-6 bg-[#1a1a1a] border border-gray-800 px-4 md:px-8 py-3 md:py-4 sm:ml-auto">
          <div className="text-center flex-1 sm:flex-none">
            <p className="text-2xl md:text-3xl font-bold text-[#1877f2]">
              {selectedIds.size}
            </p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Seleccionados</p>
          </div>
          <div className="w-px h-10 md:h-12 bg-gray-700"></div>
          <div className="text-center flex-1 sm:flex-none">
            <p className="text-2xl md:text-3xl font-bold text-white">{dispositivos.length}</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Total</p>
          </div>
        </div>
      </div>

      {/* Grid de Dispositivos */}
      {dispositivos.length === 0 ? (
        <div className="text-center py-20 bg-[#1a1a1a] border border-gray-800">
          <div className="inline-block p-10 bg-[#232323] mb-6">
            <svg className="w-20 h-20 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-2xl text-white font-semibold mb-3">No hay dispositivos disponibles</p>
          <p className="text-gray-400 text-lg">Conecta dispositivos Android vía ADB para comenzar</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dispositivos.map((dispositivo) => (
            <DispositivoCard
              key={dispositivo.id}
              dispositivo={dispositivo}
              isSelected={selectedIds.has(dispositivo.id)}
              onToggle={toggleDispositivo}
            />
          ))}
        </div>
      )}
    </div>
  );
}
