'use client';

import { useDispositivos } from '@/contexts/DispositivosContext';
import DispositivoCard from './DispositivoCard';

export default function DispositivosPanel() {
  const {
    dispositivos,
    loading,
    error,
    refetchDispositivos,
    dispositivosSeleccionados,
    toggleDispositivo,
    seleccionarTodos,
    deseleccionarTodos,
  } = useDispositivos();

  const todosSeleccionados = dispositivos.length > 0 && dispositivosSeleccionados.length === dispositivos.length;
  const algunosSeleccionados = dispositivosSeleccionados.length > 0 && !todosSeleccionados;

  return (
    <div className="bg-[#1a1a1a] border border-gray-800 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4 md:gap-0">
        <div className="flex items-center gap-3">
          <h3 className="text-lg md:text-xl font-bold text-white">
            Dispositivos Conectados
          </h3>
          <span className="bg-gray-800 px-3 py-1 text-sm font-semibold text-white">
            {dispositivosSeleccionados.length} / {dispositivos.length}
          </span>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          {/* Botón Seleccionar Todo / Deseleccionar Todo */}
          {dispositivos.length > 0 && (
            <button
              onClick={todosSeleccionados ? deseleccionarTodos : seleccionarTodos}
              className="flex-1 md:flex-none px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold transition-colors border border-gray-700"
            >
              {todosSeleccionados ? 'Deseleccionar Todo' : 'Seleccionar Todo'}
            </button>
          )}

          {/* Botón Actualizar */}
          <button
            onClick={refetchDispositivos}
            disabled={loading}
            className={`flex-1 md:flex-none px-4 py-2 font-semibold text-sm transition-all border ${loading
                ? 'bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-500'
              }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Actualizando...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Actualizar
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-4 bg-red-900/20 border border-red-900 text-red-400">
          <p className="font-semibold">Error:</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && dispositivos.length === 0 && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <svg
              className="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <p className="text-gray-400">Cargando dispositivos...</p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && dispositivos.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 text-gray-600 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
          <p className="text-gray-400 text-lg mb-2">No hay dispositivos conectados</p>
          <p className="text-gray-500 text-sm">
            Conecta un dispositivo vía USB o WiFi y haz clic en Actualizar
          </p>
        </div>
      )}

      {/* Dispositivos Grid */}
      {!loading && dispositivos.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {dispositivos.map((dispositivo) => (
            <DispositivoCard
              key={dispositivo.id}
              dispositivo={dispositivo}
              isSelected={dispositivosSeleccionados.includes(dispositivo.id)}
              onToggle={toggleDispositivo}
            />
          ))}
        </div>
      )}
    </div>
  );
}
