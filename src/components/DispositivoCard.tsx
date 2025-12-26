'use client';

import { Dispositivo } from '@/types';

interface DispositivoCardProps {
  dispositivo: Dispositivo;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

const estadoConfig = {
  inactivo: {
    label: 'Inactivo',
    color: 'text-gray-400',
    bg: 'bg-gray-800',
  },
  en_tarea: {
    label: 'En Tarea',
    color: 'text-blue-400',
    bg: 'bg-blue-900/30',
  },
  trabajando: {
    label: 'Trabajando',
    color: 'text-green-400',
    bg: 'bg-green-900/30',
  },
  error: {
    label: 'Error',
    color: 'text-red-400',
    bg: 'bg-red-900/30',
  },
};

export default function DispositivoCard({
  dispositivo,
  isSelected,
  onToggle,
}: DispositivoCardProps) {
  const estadoInfo = estadoConfig[dispositivo.estado];

  return (
    <div
      className={`bg-[#1a1a1a] border-2 transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-[#1877f2]'
          : 'border-gray-800 hover:border-gray-700'
      }`}
      onClick={() => onToggle(dispositivo.id)}
    >
      <div className="p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 md:mb-4">
          <div className={`px-2 md:px-3 py-1 ${estadoInfo.bg}`}>
            <span className={`text-xs md:text-sm font-semibold ${estadoInfo.color}`}>
              {estadoInfo.label}
            </span>
          </div>
          
          {/* Checkbox */}
          <div
            className={`w-5 h-5 md:w-6 md:h-6 border-2 flex items-center justify-center transition-all ${
              isSelected
                ? 'bg-[#1877f2] border-[#1877f2]'
                : 'bg-transparent border-gray-600'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {isSelected && (
              <svg
                className="w-3 h-3 md:w-4 md:h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>
        </div>

        <h3 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">{dispositivo.nombre}</h3>

        {/* Info */}
        <div className="space-y-2 md:space-y-3 pt-2 md:pt-3 border-t border-gray-800">
          {dispositivo.adb_id && (
            <div>
              <p className="text-xs text-gray-500 mb-1">ADB Device ID</p>
              <code className="text-xs text-gray-300 bg-[#232323] px-2 py-1 font-mono block truncate">
                {dispositivo.adb_id}
              </code>
            </div>
          )}

          {dispositivo.ultima_actualizacion && (
            <div className="flex items-center gap-1.5 md:gap-2 text-xs text-gray-500">
              <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                {new Date(dispositivo.ultima_actualizacion).toLocaleString('es-ES', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
