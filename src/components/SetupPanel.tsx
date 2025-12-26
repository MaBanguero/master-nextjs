'use client';

import { useState } from 'react';
import { useDispositivos } from '@/contexts/DispositivosContext';
import DispositivosPanel from './DispositivosPanel';
import SettingsModule from './SettingsModule';

type SetupStep = 'dispositivos' | 'settings';
type Seccion =
  | 'likes'
  | 'comentarios'
  | 'compartidas'
  | 'suscripciones'
  | 'calentamiento'
  | 'views'
  | 'playlist'
  | 'live'
  | 'maxPerfil';
type Plataforma = 'youtube' | 'tiktok';

interface SetupPanelProps {
  seccion: Seccion;
  plataforma: Plataforma;
  onComplete: (settings: any) => void;
}

export default function SetupPanel({ seccion, plataforma, onComplete }: SetupPanelProps) {
  const [currentStep, setCurrentStep] = useState<SetupStep>('dispositivos');
  const { dispositivosSeleccionados } = useDispositivos();

  const handleNextToSettings = () => {
    if (dispositivosSeleccionados.length === 0) {
      alert('Por favor selecciona al menos un dispositivo');
      return;
    }
    setCurrentStep('settings');
  };

  const handleBackToDispositivos = () => {
    setCurrentStep('dispositivos');
  };

  const handleSettingsComplete = (settings: any) => {
    // Pasar los settings completos incluyendo los dispositivos seleccionados
    onComplete({
      ...settings,
      dispositivosIds: dispositivosSeleccionados,
      plataforma,
    });
  };

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="bg-[#1a1a1a] border border-gray-800 p-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0">
          <div className="flex flex-col md:flex-row items-start md:items-center max-w-2xl gap-4 md:gap-0 w-full md:w-auto">
            {/* Step 1: Dispositivos */}
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${currentStep === 'dispositivos'
                    ? plataforma === 'youtube'
                      ? 'bg-red-600 text-white'
                      : 'bg-pink-600 text-white'
                    : 'bg-gray-700 text-gray-400'
                  }`}
              >
                {currentStep === 'settings' ? '✓' : '1'}
              </div>
              <span
                className={`text-sm md:text-base font-semibold ${currentStep === 'dispositivos' ? 'text-white' : 'text-gray-400'
                  }`}
              >
                Dispositivos
              </span>
            </div>

            {/* Connector Line */}
            <div className="hidden md:block w-32 h-0.5 bg-gray-700 mx-4"></div>

            {/* Step 2: Settings */}
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${currentStep === 'settings'
                    ? plataforma === 'youtube'
                      ? 'bg-red-600 text-white'
                      : 'bg-pink-600 text-white'
                    : 'bg-gray-700 text-gray-400'
                  }`}
              >
                2
              </div>
              <span
                className={`text-sm md:text-base font-semibold ${currentStep === 'settings' ? 'text-white' : 'text-gray-400'
                  }`}
              >
                Configuración
              </span>
            </div>
          </div>

          {/* Next Button */}
          {currentStep === 'dispositivos' && dispositivosSeleccionados.length > 0 && (
            <button
              onClick={handleNextToSettings}
              className={`w-full md:w-auto px-8 py-4 font-bold text-lg transition-all flex items-center justify-center md:justify-start gap-3 ${plataforma === 'youtube'
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-pink-600 hover:bg-pink-700 text-white'
                }`}
            >
              <span>Siguiente</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {currentStep === 'dispositivos' && (
        <div className="space-y-6">
          <DispositivosPanel />
        </div>
      )}

      {currentStep === 'settings' && (
        <SettingsModule
          seccion={seccion}
          plataforma={plataforma}
          onNext={handleSettingsComplete}
          onBack={handleBackToDispositivos}
          selectedDevicesCount={dispositivosSeleccionados.length}
        />
      )}
    </div>
  );
}
