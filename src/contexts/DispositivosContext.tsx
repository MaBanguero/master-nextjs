'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Dispositivo } from '@/types';
import { api } from '@/lib/api';

interface DispositivosContextType {
  dispositivos: Dispositivo[];
  loading: boolean;
  error: string | null;
  refetchDispositivos: () => Promise<void>;
  dispositivosSeleccionados: string[];
  toggleDispositivo: (id: string) => void;
  seleccionarTodos: () => void;
  deseleccionarTodos: () => void;
}

const DispositivosContext = createContext<DispositivosContextType | undefined>(undefined);

export function DispositivosProvider({ children }: { children: React.ReactNode }) {
  const [dispositivos, setDispositivos] = useState<Dispositivo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dispositivosSeleccionados, setDispositivosSeleccionados] = useState<string[]>([]);

  const fetchDispositivos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getDispositivos();
      setDispositivos(data);
      
      // Mantener selección de dispositivos que siguen existiendo
      setDispositivosSeleccionados(prev => 
        prev.filter(id => data.some(d => d.id === id))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar dispositivos');
      console.error('Error fetching dispositivos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch inicial
  useEffect(() => {
    fetchDispositivos();
  }, [fetchDispositivos]);

  const toggleDispositivo = useCallback((id: string) => {
    setDispositivosSeleccionados(prev =>
      prev.includes(id)
        ? prev.filter(dispositivoId => dispositivoId !== id)
        : [...prev, id]
    );
  }, []);

  const seleccionarTodos = useCallback(() => {
    setDispositivosSeleccionados(dispositivos.map(d => d.id));
  }, [dispositivos]);

  const deseleccionarTodos = useCallback(() => {
    setDispositivosSeleccionados([]);
  }, []);

  const refetchDispositivos = useCallback(async () => {
    await fetchDispositivos();
  }, [fetchDispositivos]);

  const value: DispositivosContextType = {
    dispositivos,
    loading,
    error,
    refetchDispositivos,
    dispositivosSeleccionados,
    toggleDispositivo,
    seleccionarTodos,
    deseleccionarTodos,
  };

  return (
    <DispositivosContext.Provider value={value}>
      {children}
    </DispositivosContext.Provider>
  );
}

export function useDispositivos() {
  const context = useContext(DispositivosContext);
  if (context === undefined) {
    throw new Error('useDispositivos debe ser usado dentro de un DispositivosProvider');
  }
  return context;
}
